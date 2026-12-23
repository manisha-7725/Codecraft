"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";

type Course = {
  title: string;
  grades: string;
  age: string;
  category: string;
  description: string;
  skills: string[];
  project: string;
  tone: string;
  symbol: string;
};

const courses: Course[] = [
  {
    title: "Early Learning & Creative Thinking",
    grades: "Kindergarten – Grade 2",
    age: "Ages 5–7",
    category: "Foundations",
    description: "Build curiosity, confidence and early problem-solving through playful, guided activities.",
    skills: ["Patterns", "Sequencing", "Number sense"],
    project: "Create a story, pattern or simple interactive activity.",
    tone: "violet",
    symbol: "✦",
  },
  {
    title: "Creative Coding",
    grades: "Grades 3–5",
    age: "Ages 8–10",
    category: "Coding",
    description: "Explore block-based programming and learn how instructions, events and loops bring ideas to life.",
    skills: ["Scratch", "Logic", "Animations"],
    project: "Build an animated story or a simple game.",
    tone: "amber",
    symbol: "</>",
  },
  {
    title: "Digital Innovators",
    grades: "Grades 6–8",
    age: "Ages 11–13",
    category: "Technology",
    description: "Move from visual coding to text-based programming, digital creativity and practical projects.",
    skills: ["Python basics", "Web foundations", "Problem solving"],
    project: "Create a quiz, website or small Python project.",
    tone: "blue",
    symbol: "{ }",
  },
  {
    title: "Future Builders",
    grades: "Grades 9–12",
    age: "Ages 14–18",
    category: "Advanced",
    description: "Develop deeper technical skills through guided projects, independent thinking and practical application.",
    skills: ["Python", "Web development", "AI foundations"],
    project: "Plan and present a portfolio-ready project.",
    tone: "green",
    symbol: "⌘",
  },
  {
    title: "Mathematics & Logical Reasoning",
    grades: "Kindergarten – Grade 12",
    age: "Ages 5–18",
    category: "Mathematics",
    description: "Strengthen mathematical understanding with visual explanations, practice and real-life problem solving.",
    skills: ["Number sense", "Reasoning", "Problem solving"],
    project: "Solve a themed challenge using mathematical thinking.",
    tone: "rose",
    symbol: "＋",
  },
  {
    title: "AI, Robotics & Digital Skills",
    grades: "Grades 5–12",
    age: "Ages 10–18",
    category: "Technology",
    description: "Discover how technology works and explore responsible, age-appropriate ways to create with it.",
    skills: ["AI concepts", "Digital literacy", "Design thinking"],
    project: "Design a simple prototype or AI-inspired project.",
    tone: "slate",
    symbol: "◎",
  },
];

const faqs = [
  {
    q: "Who can learn with CodeCraft?",
    a: "CodeCraft is being designed for learners from Kindergarten through Grade 12. Learning activities and course difficulty are grouped by age, grade and prior experience.",
  },
  {
    q: "Does my child need previous coding experience?",
    a: "No. Beginner pathways start with foundational concepts and guided activities. More experienced learners can be matched with a more suitable learning pathway.",
  },
  {
    q: "Are classes online?",
    a: "The CodeCraft concept is based on online learning. Contact the team to confirm available class formats, schedules and time zones.",
  },
  {
    q: "How do you choose the right program?",
    a: "A parent or learner can share the student's grade, interests and experience through the inquiry form. CodeCraft can then recommend a suitable starting pathway.",
  },
  {
    q: "Will parents receive learning updates?",
    a: "Parent communication and progress updates are part of the proposed learning experience. The exact reporting process can be confirmed when the program is launched.",
  },
];

const steps = [
  { n: "01", icon: "⌕", title: "Explore", text: "Discover subjects and pathways that match your child's interests." },
  { n: "02", icon: "▤", title: "Share learning goals", text: "Tell us the learner's grade, interests and previous experience." },
  { n: "03", icon: "▣", title: "Find the right class", text: "Discuss the suitable program, schedule and learning format." },
  { n: "04", icon: "✦", title: "Learn and create", text: "Build knowledge through guided lessons, practice and projects." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [gradeFilter, setGradeFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitted, setSubmitted] = useState(false);

  const visibleCourses = useMemo(() => {
    if (gradeFilter === "All") return courses;
    if (gradeFilter === "K–2") return courses.filter((c) => ["Early Learning & Creative Thinking", "Mathematics & Logical Reasoning"].includes(c.title));
    if (gradeFilter === "3–5") return courses.filter((c) => ["Creative Coding", "Mathematics & Logical Reasoning"].includes(c.title));
    if (gradeFilter === "6–8") return courses.filter((c) => ["Digital Innovators", "Mathematics & Logical Reasoning", "AI, Robotics & Digital Skills"].includes(c.title));
    return courses.filter((c) => ["Future Builders", "Mathematics & Logical Reasoning", "AI, Robotics & Digital Skills"].includes(c.title));
  }, [gradeFilter]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("parentName") || "");
    const email = String(form.get("email") || "");
    const grade = String(form.get("grade") || "");
    const interest = String(form.get("interest") || "");
    const message = String(form.get("message") || "");
    const subject = encodeURIComponent("CodeCraft learning enquiry");
    const body = encodeURIComponent(
      `Parent/Guardian: ${name}\nEmail: ${email}\nStudent grade: ${grade}\nArea of interest: ${interest}\nMessage: ${message}`
    );
    window.location.href = `mailto:hello@codecraft.example?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="CodeCraft home">
            <img src="/logo-full.webp" alt="CodeCraft" />
          </a>
          <button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? "×" : "☰"}
          </button>
          <nav className={menuOpen ? "main-nav open" : "main-nav"}>
            <a href="#programs" onClick={closeMenu}>Programs</a>
            <a href="#approach" onClick={closeMenu}>Our approach</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#parents" onClick={closeMenu}>For parents</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Enquire now <span>↗</span></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> ONLINE LEARNING FOR K–12</div>
              <h1>Curious minds.<br /><span>Creative futures.</span></h1>
              <p className="hero-lead">
                Give your child the confidence to explore, solve problems and create.
                Discover engaging online learning in coding, mathematics and technology
                for Kindergarten to Grade 12.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#programs">Explore programs <span>→</span></a>
                <a className="button button-outline" href="#approach">How learning works</a>
              </div>
              <div className="hero-footnote"><span className="mini-check">✓</span> Learning pathways for different ages and experience levels</div>
            </div>
            <div className="hero-art" aria-label="Illustration of a laptop with coding symbols">
              <div className="art-orbit orbit-one" />
              <div className="art-orbit orbit-two" />
              <div className="art-spark spark-one">✦</div>
              <div className="art-spark spark-two">✳</div>
              <div className="art-card card-top"><span className="card-icon">✦</span><span><b>Think creatively</b><small>Explore new ideas</small></span></div>
              <div className="laptop">
                <div className="laptop-screen">
                  <div className="screen-bar"><i /><i /><i /><span>codecraft.learn</span></div>
                  <div className="screen-content">
                    <div className="code-line short"><em>01</em><b>let</b> idea = <strong>"hello";</strong></div>
                    <div className="code-line"><em>02</em><b>create</b>(idea);</div>
                    <div className="code-line short"><em>03</em><b>learn</b>( );</div>
                    <div className="screen-center">&lt; <span>✦</span> &gt;</div>
                    <div className="screen-caption">Imagine • Build • Share</div>
                  </div>
                </div>
                <div className="laptop-base"><span /></div>
              </div>
              <div className="art-card card-bottom"><span className="card-icon">◎</span><span><b>Build real projects</b><small>Learn by creating</small></span></div>
              <div className="art-label">A little curiosity goes a long way.</div>
            </div>
          </div>
          <div className="hero-bottom-line" />
        </section>

        <section className="trust-strip" aria-label="CodeCraft learning principles">
          <div className="container trust-grid">
            <div><span className="trust-icon">⌘</span><span><b>Age-aware pathways</b><small>Learning by grade and level</small></span></div>
            <div><span className="trust-icon">✳</span><span><b>Hands-on learning</b><small>Practice through projects</small></span></div>
            <div><span className="trust-icon">◎</span><span><b>Build confidence</b><small>Progress at a guided pace</small></span></div>
            <div><span className="trust-icon">↗</span><span><b>Future-ready skills</b><small>Think, create and explore</small></span></div>
          </div>
        </section>

        <section className="section programs-section" id="programs">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">LEARNING PATHWAYS</div>
              <h2>Find the right path for <span>every learner.</span></h2>
              <p>From first discoveries to ambitious projects, explore learning designed around a student's stage and interests.</p>
            </div>
            <div className="filter-row" aria-label="Filter programs by grade">
              <span className="filter-label">Explore by grade</span>
              {["All", "K–2", "3–5", "6–8", "9–12"].map((grade) => (
                <button key={grade} className={gradeFilter === grade ? "filter-chip active" : "filter-chip"} onClick={() => setGradeFilter(grade)}>
                  {grade === "All" ? "All programs" : grade === "K–2" ? "KG–2" : `Grades ${grade}`}
                </button>
              ))}
            </div>
            <div className="course-grid">
              {visibleCourses.map((course) => (
                <article className="course-card" key={course.title}>
                  <div className={`course-art ${course.tone}`}>
                    <span className="course-symbol">{course.symbol}</span>
                    <span className="course-category">{course.category}</span>
                    <span className="course-orbit" />
                  </div>
                  <div className="course-body">
                    <div className="course-meta"><span>{course.grades}</span><span>{course.age}</span></div>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <div className="skill-list">{course.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
                    <div className="project-line"><b>Example project</b><span>{course.project}</span></div>
                    <a className="text-link" href="#contact">Ask about this program <span>→</span></a>
                  </div>
                </article>
              ))}
            </div>
            <p className="section-note">Program names, grade groupings and sample projects shown here are proposed CodeCraft website content. Final curriculum and availability should be confirmed by the CodeCraft team.</p>
          </div>
        </section>

        <section className="grade-band">
          <div className="container grade-band-inner">
            <div><div className="eyebrow light">FROM KINDERGARTEN TO GRADE 12</div><h2>One learning journey.<br /><span>Many ways to grow.</span></h2></div>
            <div className="grade-stages">
              <div><b>KG–2</b><span>Discover</span></div><i>→</i>
              <div><b>3–5</b><span>Explore</span></div><i>→</i>
              <div><b>6–8</b><span>Experiment</span></div><i>→</i>
              <div><b>9–12</b><span>Innovate</span></div>
            </div>
          </div>
        </section>

        <section className="section approach-section" id="approach">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">THE CODECRAFT EXPERIENCE</div>
              <h2>Learning that goes <span>beyond the screen.</span></h2>
              <p>We want learners to do more than watch a lesson. They should ask questions, try ideas, solve challenges and make something of their own.</p>
            </div>
            <div className="feature-grid">
              <article className="feature-card"><div className="feature-icon">⌘</div><h3>Structured learning paths</h3><p>Clear pathways help learners move from foundational ideas to more challenging concepts at an appropriate pace.</p></article>
              <article className="feature-card"><div className="feature-icon">✳</div><h3>Learn by doing</h3><p>Activities, practice and projects help students apply what they learn and make their understanding visible.</p></article>
              <article className="feature-card"><div className="feature-icon">◎</div><h3>Guidance and feedback</h3><p>Instructor guidance and constructive feedback can help learners build confidence and keep improving.</p></article>
              <article className="feature-card"><div className="feature-icon">↗</div><h3>Creative problem-solving</h3><p>Students are encouraged to experiment, debug, think independently and approach challenges in different ways.</p></article>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div className="about-visual">
              <div className="about-window">
                <div className="window-top"><span /><span /><span /></div>
                <div className="window-body"><div className="window-code">{"{ }"}</div><div className="window-lines"><i /><i /><i /><i /></div><div className="window-star">✦</div></div>
              </div>
              <div className="about-sticker">Ideas<br />into action <b>✦</b></div>
            </div>
            <div className="about-copy">
              <div className="eyebrow">ABOUT CODECRAFT</div>
              <h2>Helping young learners turn <span>curiosity into capability.</span></h2>
              <p>CodeCraft is an online learning platform concept for Kindergarten to Grade 12 students. Our goal is to make learning engaging, practical and relevant to the world children are growing up in.</p>
              <p>Through coding, mathematics and technology-focused learning, students can develop logical thinking, creativity, digital confidence and the habit of learning by doing.</p>
              <div className="mission-box"><b>Our learning belief</b><span>Every child can explore, create and grow when learning is designed for their stage, interests and potential.</span></div>
              <a className="text-link" href="#contact">Talk to the CodeCraft team <span>→</span></a>
            </div>
          </div>
        </section>

        <section className="section steps-section">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">GETTING STARTED</div>
              <h2>A clear start for <span>families.</span></h2>
              <p>From the first enquiry to the first project, make the next step simple.</p>
            </div>
            <div className="steps-grid">
              {steps.map((step) => <article className="step-card" key={step.n}><div className="step-top"><span>{step.n}</span><b>{step.icon}</b></div><h3>{step.title}</h3><p>{step.text}</p></article>)}
            </div>
          </div>
        </section>

        <section className="section parents-section" id="parents">
          <div className="container parents-grid">
            <div><div className="eyebrow">FOR PARENTS & GUARDIANS</div><h2>A learning partner for <span>your family.</span></h2><p className="parents-lead">Choosing an online program is a family decision. CodeCraft's proposed parent experience is designed to make expectations, learning goals and communication clear.</p></div>
            <div className="parent-points">
              <div><b>01</b><span><strong>Understand the pathway</strong><small>Know what your child is learning and why it is suitable for their grade and experience.</small></span></div>
              <div><b>02</b><span><strong>Stay connected</strong><small>Ask questions about class schedules, learning activities and ways to support practice at home.</small></span></div>
              <div><b>03</b><span><strong>Celebrate progress</strong><small>Use completed activities and projects as conversation starters about what your child can do.</small></span></div>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container faq-layout">
            <div className="faq-intro"><div className="eyebrow">NEED TO KNOW MORE?</div><h2>Questions parents <span>often ask.</span></h2><p>Still deciding which learning path is right? Send us your question and the CodeCraft team can help.</p><a className="text-link" href="#contact">Ask a question <span>→</span></a></div>
            <div className="faq-list">
              {faqs.map((faq, index) => <div className="faq-item" key={faq.q}><button className="faq-question" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{faq.q}</span><b>{openFaq === index ? "−" : "+"}</b></button>{openFaq === index && <p className="faq-answer">{faq.a}</p>}</div>)}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-grid">
            <div className="contact-copy"><div className="eyebrow light">START A CONVERSATION</div><h2>Let's find the right learning path for your child.</h2><p>Share a few details and tell us what your child is interested in. Our team can follow up about suitable programs and next steps.</p><div className="contact-detail"><span>✉</span><span><b>Email</b><small>Replace this with your official CodeCraft email</small></span></div></div>
            <form className="enquiry-form" onSubmit={handleSubmit}>
              <h3>Learning enquiry</h3><p>For parents and guardians</p>
              <label>Parent / guardian name<input name="parentName" placeholder="Your full name" required /></label>
              <label>Email address<input name="email" type="email" placeholder="you@example.com" required /></label>
              <div className="form-row"><label>Student's grade<select name="grade" defaultValue="" required><option value="" disabled>Select grade</option>{["Kindergarten","Grade 1","Grade 2","Grade 3","Grade 4","Grade 5","Grade 6","Grade 7","Grade 8","Grade 9","Grade 10","Grade 11","Grade 12"].map(g => <option key={g}>{g}</option>)}</select></label><label>Area of interest<select name="interest" defaultValue="Coding"><option>Coding</option><option>Mathematics</option><option>AI & Technology</option><option>Not sure yet</option></select></label></div>
              <label>How can we help?<textarea name="message" rows={3} placeholder="Tell us about your child's interests or learning goals." /></label>
              <button className="button button-primary form-submit" type="submit">Send enquiry <span>→</span></button>
              {submitted && <small className="form-note">Your email app should open with the enquiry details. Update the placeholder email address in the code before publishing.</small>}
              <small className="privacy-note">Please have a parent or guardian complete this enquiry for learners under 18.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
        <div className="footer-brand">
  <img src="/logo-full.webp" alt="CodeCraft" />
  <p>Learning today. Creating tomorrow.</p>
</div>
          <div className="footer-column"><b>Explore</b><a href="#programs">Programs</a><a href="#approach">Our approach</a><a href="#about">About CodeCraft</a></div>
          <div className="footer-column"><b>For families</b><a href="#parents">Parent information</a><a href="#contact">Contact</a><a href="#programs">K–12 pathways</a></div>
          <div className="footer-column"><b>Get started</b><a href="#contact">Make an enquiry</a><a href="#faq">FAQs</a></div>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} CodeCraft. All rights reserved.</span><span>Built for curious minds, from KG to Grade 12.</span></div>
      </footer>
    </>
  );
}
