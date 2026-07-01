import { services, sourceCopy } from "@/lib/siteData";

export default function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="section-head page-pad">
        <p className="eyebrow">Our Services</p>
        <h2>Forestry Mulching &amp; Land Clearing in the Ozarks</h2>
        <p>{sourceCopy.services}</p>
      </div>

      <div className="service-grid page-pad">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <div className="service-img">
              <img src={service.image} alt={service.title} />
            </div>
            <h3>{service.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
