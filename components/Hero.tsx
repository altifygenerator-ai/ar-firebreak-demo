import { business, heroImage, serviceAreas, sourceCopy } from "@/lib/siteData";

export default function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-image-wrap">
        <img className="hero-image" src={heroImage.src} alt={heroImage.alt} />
      </div>
      <div className="hero-overlay" />

      <div className="hero-content page-pad">
        <div className="hero-copy">
          <p className="eyebrow">{business.subheadline}</p>
          <h1 id="hero-title">
            Forestry Mulching <span>&amp;</span> Land Clearing
          </h1>
          <div className="area-pills">
            {serviceAreas.slice(0, 5).map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
          <div className="hero-actions">
            <a className="btn" href={business.phoneHref}>
              Call Now
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get Free Quote Now
            </a>
          </div>
        </div>

        <form className="quote-form hero-form" action={business.emailHref} method="post" encType="text/plain">
          <p className="form-kicker">Get A Free Quote</p>
          <p>{sourceCopy.quote}</p>
          <div className="form-grid compact">
            <label>
              First name*
              <input name="First name" required />
            </label>
            <label>
              Last name*
              <input name="Last name" required />
            </label>
            <label>
              Phone*
              <input name="Phone" type="tel" required />
            </label>
            <label>
              Email*
              <input name="Email" type="email" required />
            </label>
          </div>
          <label>
            Message*
            <textarea name="Message" required rows={4} />
          </label>
          <button className="btn form-btn" type="submit">
            Free Quote
          </button>
        </form>
      </div>
    </section>
  );
}
