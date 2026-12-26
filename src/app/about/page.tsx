import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="inner-page">
      <section className="programs-page-hero">
        <div className="container">
          <div className="eyebrow">ABOUT KODE QRAFT</div>
          <h1>
            Curious minds.
            <span> Creative futures.</span>
          </h1>
          <p>
            Kode Qraft is an online K–12 learning community helping young
            learners build lasting skills in coding, mathematics, creativity,
            and technology.
          </p>
        </div>
      </section>

      <section className="container program-levels">
        <div className="level-grid">
          <article className="level-card">
            <span>KG – GRADE 2</span>
            <h2>Discover</h2>
            <p>
              Playful puzzles, patterns, and early creative thinking to spark
              curiosity.
            </p>
          </article>
          <article className="level-card">
            <span>GRADES 3 – 5</span>
            <h2>Explore</h2>
            <p>
              Block-based coding, animations, and interactive games that bring
              ideas to life.
            </p>
          </article>
          <article className="level-card">
            <span>GRADES 6 – 8</span>
            <h2>Experiment</h2>
            <p>
              Transition to text-based programming, web foundations, and
              problem-solving.
            </p>
          </article>
          <article className="level-card">
            <span>GRADES 9 – 12</span>
            <h2>Innovate</h2>
            <p>
              Python, web development, AI foundations, and portfolio-ready
              projects.
            </p>
          </article>
        </div>
      </section>

      <section className="program-cta">
        <div className="container">
          <h2>3,000+ students learning and creating</h2>
          <p>
            Want to learn more about our classes or find the right level for
            your child?
          </p>
          <Link href="/contact" className="primary-button">
            Contact our team
          </Link>
        </div>
      </section>
    </main>
  );
}
