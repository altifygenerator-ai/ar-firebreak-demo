import { business, navItems, serviceAreas } from "@/lib/siteData";

export default function Header() {
  return (
    <header className="site-header" id="home">
      <div className="top-strip">
        <div className="service-area-line" aria-label="Service areas">
          {serviceAreas.slice(0, 5).map((area) => (
            <span key={area}>{area}</span>
          ))}
          <span>ETC...</span>
        </div>
        <a className="top-call" href={business.phoneHref}>
          Forestry Mulching Now <strong>Call Us: {business.phone}</strong>
        </a>
      </div>

      <div className="nav-shell">
        <a className="brand" href="#home" aria-label="A R Firebreak LLC home">
          <img src={business.logo} alt="A R Firebreak and Land Management LLC logo" />
          <span>{business.longName}</span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="btn btn-small" href="#contact">
          Free Quote
        </a>
      </div>
    </header>
  );
}
