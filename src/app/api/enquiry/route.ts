import { NextRequest, NextResponse } from "next/server";
import { deliveryConfigured, enquirySchema } from "@/lib/enquiry";
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin)
    return NextResponse.json(
      { error: "Submit the enquiry from this website." },
      { status: 403 },
    );
  if (Number(request.headers.get("content-length") || 0) > 20000)
    return NextResponse.json(
      { error: "Your enquiry is too long." },
      { status: 413 },
    );
  let input: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 20000)
      return NextResponse.json(
        { error: "Your enquiry is too long." },
        { status: 413 },
      );
    input = JSON.parse(raw);
  } catch {
    return NextResponse.json(
      { error: "Check your enquiry and try again." },
      { status: 400 },
    );
  }
  const result = enquirySchema.safeParse(input);
  if (!result.success)
    return NextResponse.json(
      {
        error: "Please check the highlighted fields.",
        fields: result.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  if (!deliveryConfigured())
    return NextResponse.json(
      {
        error:
          "Online enquiries are not connected yet. Your message has not been sent. Please contact the person who shared this website.",
      },
      { status: 503 },
    );
  const data = result.data;
  const text = `Greensolve construction project enquiry\n\nName: ${data.name}\nOrganisation: ${data.company || "Not supplied"}\nEmail: ${data.email}\nPhone: ${data.phone}\nLocation: ${data.location}\nType: ${data.projectType}\nTimeline: ${data.timeline || "Not supplied"}\n\n${data.description}\n\nThe sender consented to being contacted about this project.`;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM,
        to: [process.env.ENQUIRY_TO],
        reply_to: data.email,
        subject: "Greensolve — new construction project enquiry",
        text,
      }),
      signal: AbortSignal.timeout(12000),
    });
    const receipt = await response.json();
    if (!response.ok || !receipt.id) throw new Error("Delivery failed");
    return NextResponse.json({
      message:
        "Your enquiry has been accepted for email delivery. Greensolve will review the project details.",
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Your enquiry could not be sent. Please try again later. No delivery has been confirmed.",
      },
      { status: 502 },
    );
  }
}
