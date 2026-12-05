import Link from "next/link";
import Brand from "./Brand";
import { company, navigation, publicBusinessLines } from "@/config/company";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-main">
          <div>
            <Link href="/" aria-label="Greensolve home">
              <Brand />
            </Link>
            <p>
              Responsible thinking.
              <br />
              Lasting value.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="footer-focus">
            <p className="eyebrow">Our current focus</p>
            {publicBusinessLines.map((line) => (
              <Link key={line.name} href={line.route!}>
                {line.name}
              </Link>
            ))}
            {company.contact.email && (
              <a href={`mailto:${company.contact.email}`}>
                {company.contact.email}
              </a>
            )}
            {company.contact.phone && (
              <a href={`tel:${company.contact.phone}`}>
                {company.contact.phone}
              </a>
            )}
            {company.contact.address && <p>{company.contact.address}</p>}
            {company.social.map((item) => (
              <a key={item.url} href={item.url}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {company.legalName || company.name}.
            All rights reserved.
          </span>
          <span>
            Designed & Developed by Jaeger Media & Technologies (Pvt) Ltd
          </span>
        </div>
      </div>
    </footer>
  );
}
