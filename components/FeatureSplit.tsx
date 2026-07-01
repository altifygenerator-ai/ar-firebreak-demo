import { business, gallery, sourceCopy } from "@/lib/siteData";

export default function FeatureSplit() {
  return (
    <section className="section split-section">
      <div className="split-inner page-pad">
        <div className="split-image-stack">
          <img className="split-main" src={gallery[4].src} alt={gallery[4].alt} />
          <img className="split-float" src={gallery[6].src} alt={gallery[6].alt} />
        </div>
        <div className="split-copy">
          <p className="eyebrow">About A R Firebreak LLC</p>
          <h2>Call Today {business.phone}</h2>
          <p>{sourceCopy.about}</p>
          <p>{sourceCopy.expertise}</p>
          <div className="split-actions">
            <a className="btn" href={business.phoneHref}>
              Call Now
            </a>
            <a className="text-link" href={business.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
