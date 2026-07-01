import { trustItems } from "@/lib/siteData";

export default function TrustBar() {
  return (
    <section className="trust-bar" aria-label="A R Firebreak details">
      <div className="trust-track">
        {[...trustItems, ...trustItems].map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
    </section>
  );
}
