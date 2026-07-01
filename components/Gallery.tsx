import { gallery } from "@/lib/siteData";

export default function Gallery() {
  return (
    <section className="section gallery-section" id="gallery">
      <div className="section-head page-pad centered">
        <p className="eyebrow">Project Gallery</p>
        <h2>Forestry Mulching &amp; Land Clearing</h2>
      </div>
      <div className="gallery-grid page-pad">
        {gallery.map((image, index) => (
          <figure className={index === 0 || index === 4 ? "gallery-card wide" : "gallery-card"} key={image.src}>
            <img src={image.src} alt={image.alt} />
          </figure>
        ))}
      </div>
    </section>
  );
}
