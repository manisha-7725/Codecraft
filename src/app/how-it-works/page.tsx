import Link from "next/link";

const steps = [
  {
    n: "01",
    icon: "⌕",
    title: "Explore",
    text: "Discover subjects and pathways that match your child's interests.",
  },
  {
    n: "02",
    icon: "▤",
    title: "Share learning goals",
    text: "Tell us the learner's grade, interests and previous experience.",
  },
  {
    n: "03",
    icon: "▣",
    title: "Find the right class",
    text: "Discuss the suitable program, schedule and learning format.",
  },
  {
    n: "04",
    icon: "✦",
    title: "Learn and create",
    text: "Build knowledge through guided lessons, practice and projects.",
  },
];

export default function HowItWorksPage() {
  return (
    <main className="inner-page">
      <section className="programs-page-hero">
        <div className="container">
          <div className="eyebrow">HOW KODE QRAFT WORKS</div>
          <h1>
            Simple steps to start
            <span> learning with confidence.</span>
          </h1>
          <p>
            From choosing the right grade pathway to building real projects in
            live online classes, here is how learners get started at Kode Qraft.
          </p>
        </div>
      </section>

      <section className="container program-levels">
        <div className="level-grid">
          {steps.map((step) => (
            <article className="level-card" key={step.n}>
              <span>STEP {step.n}</span>
              <h2>{step.title}</h2>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container additional-learning">
        <div className="section-heading">
          <div className="eyebrow">THE KODE QRAFT EXPERIENCE</div>
          <h2>Learning that goes beyond the screen</h2>
          <p>
            Every session combines structured guidance, hands-on practice, and
            creative problem-solving tailored to the learner&apos;s stage.
          </p>
        </div>

        <div className="level-grid">
          <article className="level-card">
            <h3>Structured paths</h3>
            <p>Clear progression from block coding to Python, web, and AI.</p>
          </article>
          <article className="level-card">
            <h3>Learn by doing</h3>
            <p>Students build games, stories, websites, and mini-apps.</p>
          </article>
          <article className="level-card">
            <h3>Live guidance</h3>
            <p>Constructive feedback from instructors in every lesson.</p>
          </article>
          <article className="level-card">
            <h3>Parent updates</h3>
            <p>Clear communication on milestones and next steps.</p>
          </article>
        </div>
      </section>

      <section className="program-cta">
        <div className="container">
          <h2>Ready to find the right class?</h2>
          <p>Explore our programs or reach out to our team for guidance.</p>
          <Link href="/programs" className="primary-button">
            Explore programs
          </Link>
        </div>
      </section>
    </main>
  );
}
