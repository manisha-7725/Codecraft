
import Link from "next/link";

export default function TestimonialsPage() {
  return (
    <main className="inner-page">
      <section className="programs-page-hero">
        <div className="container page-hero-grid">
          <div>
            <div className="eyebrow">TESTIMONIALS</div>

            <h1>
              What parents and learners
              <span> say about Kode Qraft.</span>
            </h1>

            <p>
              We believe every learner should have the opportunity
              to explore, create and grow through technology.
              We would love to hear about your Kode Qraft experience.
            </p>
          </div>
          <div className="page-hero-media">
            <img
              src="/testimonials-banner.jpg"
              alt="Students and parents celebrating coding projects"
              className="page-hero-image"
            />
          </div>
        </div>
      </section>

      <section className="container program-levels">
        <div className="testimonial-grid">
          <article className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p>
              &ldquo;A welcoming learning environment where children can explore
              technology and develop their creativity.&rdquo;
            </p>
            <h3>Parent testimonial</h3>
            <small>KG – Grade 5 Pathway</small>
          </article>
          <article className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p>
              &ldquo;The opportunity to learn through practical activities and
              creative projects makes learning exciting.&rdquo;
            </p>
            <h3>Student testimonial</h3>
            <small>Creative Coding &amp; Games</small>
          </article>
          <article className="testimonial-card">
            <div className="testimonial-stars">★★★★★</div>
            <p>
              &ldquo;A learning journey that encourages curiosity, confidence
              and real problem-solving skills.&rdquo;
            </p>
            <h3>Parent testimonial</h3>
            <small>Python &amp; Technology</small>
          </article>
        </div>
      </section>

      <section className="container testimonial-intro">
        <div className="testimonial-feature testimonial-feature-grid">
          <div>
            <div className="eyebrow">SHARE YOUR EXPERIENCE</div>

            <h2>Every learning journey has a story.</h2>

            <p>
              Has your child built a game, created an animation,
              explored Python or discovered something new?
              Share your experience with the Kode Qraft team.
            </p>

            <Link href="/contact" className="primary-button">
              Share your feedback
            </Link>
          </div>
          <img
            src="/kids-learning.png"
            alt="Young learners building projects together"
            className="testimonial-feature-image"
          />
        </div>
      </section>

      <section className="program-cta">
        <div className="container">
          <h2>Your child&apos;s creative journey starts here.</h2>

          <p>
            Explore our live online coding and technology courses.
          </p>

          <Link href="/programs" className="primary-button">
            Explore programs
          </Link>
        </div>
      </section>
    </main>
  );
}
