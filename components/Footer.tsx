import { business } from "@/lib/siteData";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner page-pad">
        <div>
          <img src={business.logo} alt="A R Firebreak and Land Management LLC logo" />
          <p>{business.longName}</p>
        </div>
        <div>
          <a href={business.phoneHref}>{business.phone}</a>
          <a href={business.emailHref}>{business.email}</a>
          <a href={business.facebook} target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
