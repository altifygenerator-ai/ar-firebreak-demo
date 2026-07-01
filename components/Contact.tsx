import { business, serviceAreas } from "@/lib/siteData";

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-inner page-pad">
        <div className="contact-copy">
          <p className="eyebrow">Contact Us</p>
          <h2>Call or Email Us for a Free Quote</h2>
          <div className="contact-lines">
            <a href={business.phoneHref}>CALL OR TEXT US!!! {business.phone}</a>
            <a href={business.emailHref}>{business.email}</a>
            <a href={business.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
          <div className="area-list">
            {serviceAreas.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
        </div>

        <form className="quote-form contact-form" action={business.emailHref} method="post" encType="text/plain">
          <div className="form-grid">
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
            Subject*
            <input name="Subject" required />
          </label>
          <label>
            Message*
            <textarea name="Message" required rows={5} />
          </label>
          <button className="btn form-btn" type="submit">
            Send
          </button>
        </form>
      </div>
    </section>
  );
}
