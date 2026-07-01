import { reviews } from "@/lib/siteData";

export default function Reviews() {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="reviews-inner page-pad">
        <div>
          <p className="eyebrow">Client Testimonials</p>
          <h2>What Our Clients Say</h2>
        </div>
        <div className="review-list">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <p>“{review.quote}”</p>
              <div>
                <strong>{review.name}</strong>
                <span>{review.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
