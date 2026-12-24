"use client";
import Link from "next/link";

import {courses} from "@/data/courses";

import { useMemo, useState } from "react";

// type Course = {
//   slug: string;
//   title: string;
//   grades: string;
//   age: string;
//   category: string;
//   description: string;
//   skills: string[];
//   project: string;
//   tone: string;
//   symbol: string;
// };

// const courses: Course[] = [
//   {
//     slug: "early-learning",
//     title: "Early Learning & Creative Thinking",
//     grades: "Kindergarten – Grade 2",
//     age: "Ages 5–7",
//     category: "Foundations",
//     description: "Build curiosity, confidence and early problem-solving through playful, guided activities.",
//     skills: ["Patterns", "Sequencing", "Number sense"],
//     project: "Create a story, pattern or simple interactive activity.",
//     tone: "violet",
//     symbol: "✦",
//   },
//   {
//     slug: "creative-coding",
//     title: "Creative Coding",
//     grades: "Grades 3–5",
//     age: "Ages 8–10",
//     category: "Coding",
//     description: "Explore block-based programming and learn how instructions, events and loops bring ideas to life.",
//     skills: ["Scratch", "Logic", "Animations"],
//     project: "Build an animated story or a simple game.",
//     tone: "amber",
//     symbol: "</>",
//   },
//   {
//     slug: "digital-innovators",
//     title: "Digital Innovators",
//     grades: "Grades 6–8",
//     age: "Ages 11–13",
//     category: "Technology",
//     description: "Move from visual coding to text-based programming, digital creativity and practical projects.",
//     skills: ["Python basics", "Web foundations", "Problem solving"],
//     project: "Create a quiz, website or small Python project.",
//     tone: "blue",
//     symbol: "{ }",
//   },
//   {
//     slug: "future-builders",
//     title: "Future Builders",
//     grades: "Grades 9–12",
//     age: "Ages 14–18",
//     category: "Advanced",
//     description: "Develop deeper technical skills through guided projects, independent thinking and practical application.",
//     skills: ["Python", "Web development", "AI foundations"],
//     project: "Plan and present a portfolio-ready project.",
//     tone: "green",
//     symbol: "⌘",
//   },
//   {
//     slug: "mathematics-logical-reasoning",
//     title: "Mathematics & Logical Reasoning",
//     grades: "Kindergarten – Grade 12",
//     age: "Ages 5–18",
//     category: "Mathematics",
//     description: "Strengthen mathematical understanding with visual explanations, practice and real-life problem solving.",
//     skills: ["Number sense", "Reasoning", "Problem solving"],
//     project: "Solve a themed challenge using mathematical thinking.",
//     tone: "rose",
//     symbol: "＋",
//   },
//   {
//     slug: "ai-robotics-digital-skills",
//     title: "AI, Robotics & Digital Skills",
//     grades: "Grades 5–12",
//     age: "Ages 10–18",
//     category: "Technology",
//     description: "Discover how technology works and explore responsible, age-appropriate ways to create with it.",
//     skills: ["AI concepts", "Digital literacy", "Design thinking"],
//     project: "Design a simple prototype or AI-inspired project.",
//     tone: "slate",
//     symbol: "◎",
//   },
// ];

const faqs = [
  {
    q: "Who can learn with CodeCraft?",
    a: "CodeCraft offers learning pathways designed for learners from Kindergarten through Grade 12.",
  },
  {
    q: "Does my child need previous coding experience?",
    a: "No. Beginner pathways start with foundational concepts and guided activities.",
  },
  {
    q: "Are classes online?",
    a: "CodeCraft is designed around online learning. Contact our team to confirm available schedules and class formats.",
  },
  {
    q: "How do you choose the right program?",
    a: "Share your child's grade, interests and previous experience through our enquiry form. Our team can help recommend a suitable pathway.",
  },
  {
    q: "Will parents receive learning updates?",
    a: "Contact our team to learn about parent communication and available progress updates.",
  },
];

const steps = [
  { n: "01", icon: "⌕", title: "Explore", text: "Discover subjects and pathways that match your child's interests." },
  { n: "02", icon: "▤", title: "Share learning goals", text: "Tell us the learner's grade, interests and previous experience." },
  { n: "03", icon: "▣", title: "Find the right class", text: "Discuss the suitable program, schedule and learning format." },
  { n: "04", icon: "✦", title: "Learn and create", text: "Build knowledge through guided lessons, practice and projects." },
];

const testimonials = [
  {
    quote: "A welcoming learning environment where children can explore technology and develop their creativity.",
    name: "Parent testimonial",
    detail: "Replace with an approved parent review",
  },
  {
    quote: "The opportunity to learn through practical activities and creative projects makes learning exciting.",
    name: "Student testimonial",
    detail: "Replace with an approved student review",
  },
  {
    quote: "A learning journey that encourages curiosity, confidence and problem-solving.",
    name: "Parent testimonial",
    detail: "Replace with an approved parent review",
  },
];

export default function Home() {
  const [gradeFilter, setGradeFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleCourses = useMemo(() => {
    if (gradeFilter === "All") return courses;
    if (gradeFilter === "K–2")
      return courses.filter((c) => ["early-learning", "mathematics-logical-reasoning"].includes(c.slug));
    if (gradeFilter === "3–5")
      return courses.filter((c) => ["creative-coding", "mathematics-logical-reasoning"].includes(c.slug));
    if (gradeFilter === "6–8")
      return courses.filter((c) => ["digital-innovators", "mathematics-logical-reasoning", "ai-robotics-digital-skills"].includes(c.slug));
    return courses.filter((c) => ["future-builders", "mathematics-logical-reasoning", "ai-robotics-digital-skills"].includes(c.slug));
  }, [gradeFilter]);

  return (
    <>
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

            <div className="hero-art">
  <img
    src="/codecraft-hero.png"
    alt="Children learning coding at CodeCraft"
    className="hero-main-image"
  />
</div>

          </div>
          <div className="hero-bottom-line" />
        </section>

        <section className="trust-strip">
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
              <p>From first discoveries to ambitious projects, explore learning designed around a student&apos;s stage and interests.</p>
            </div>

            <div className="filter-row">
              <span className="filter-label">Explore by grade</span>
              {["All", "K–2", "3–5", "6–8", "9–12"].map((grade) => (
                <button
                  key={grade}
                  className={gradeFilter === grade ? "filter-chip active" : "filter-chip"}
                  onClick={() => setGradeFilter(grade)}
                >
                  {grade === "All" ? "All programs" : grade === "K–2" ? "KG–2" : `Grades ${grade}`}
                </button>
              ))}
            </div>

            {/* <div className="course-grid">
              {visibleCourses.map((course, index) => (
                <article className="course-card" key={course.slug}>
                  <a className="course-image-link" href={`/programs/${course.slug}`} aria-label={`Explore ${course.title}`}>
                    <img
                      className="course-photo"
                      src="/kids-learning.png"
                      alt={`Children learning and exploring ${course.category.toLowerCase()}`}
                      loading="lazy"
                    />
                    <span className="course-image-overlay">Explore program ↗</span>
                  </a>

                  <div className={`course-art ${course.tone}`}>
                    <span className="course-symbol">{course.symbol}</span>
                    <span className="course-category">{course.category}</span>
                    <span className="course-orbit" />
                  </div>

                  <div className="course-body">
                    <div className="course-meta"><span>{course.grades}</span><span>{course.age}</span></div>
                    <h3>{course.title}</h3>
                    <p>{course.description}</p>
                    <div className="skill-list">
                      {course.skills.map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                    <div className="project-line"><b>Example project</b><span>{course.project}</span></div>
                    <a className="text-link" href={`/programs/${course.slug}`}>
                      Explore this program <span>→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div> */}

            <p className="section-note">
              Program names, grade groupings and sample projects are proposed website content.
              Final curriculum and availability should be confirmed by the CodeCraft team.
            </p>
          </div>
        </section>

        <section className="impact-section">
          <div className="container impact-inner">
            <div className="eyebrow light">OUR LEARNING COMMUNITY</div>
            <h2>Growing curious minds and <span>creative futures.</span></h2>
            <div className="impact-number">3,000+</div>
            <p>Students learning, exploring and building skills for tomorrow.</p>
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
              <p>We want learners to ask questions, try ideas, solve challenges and make something of their own.</p>
            </div>
            <div className="feature-grid">
              <article className="feature-card"><div className="feature-icon">⌘</div><h3>Structured learning paths</h3><p>Clear pathways help learners move from foundational ideas to more challenging concepts.</p></article>
              <article className="feature-card"><div className="feature-icon">✳</div><h3>Learn by doing</h3><p>Activities, practice and projects help students apply what they learn.</p></article>
              <article className="feature-card"><div className="feature-icon">◎</div><h3>Guidance and feedback</h3><p>Instructor guidance and constructive feedback help learners build confidence.</p></article>
              <article className="feature-card"><div className="feature-icon">↗</div><h3>Creative problem-solving</h3><p>Students are encouraged to experiment, debug and think independently.</p></article>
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
              <p>CodeCraft is an online learning platform for Kindergarten to Grade 12 students. Our goal is to make learning engaging, practical and relevant to the world children are growing up in.</p>
              <p>Through coding, mathematics and technology-focused learning, students can develop logical thinking, creativity and digital confidence.</p>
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
              {steps.map((step) => (
                <article className="step-card" key={step.n}>
                  <div className="step-top"><span>{step.n}</span><b>{step.icon}</b></div>
                  <h3>{step.title}</h3><p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section parents-section" id="parents">
          <div className="container parents-grid">
            <div><div className="eyebrow light">FOR PARENTS & GUARDIANS</div><h2>A learning partner for <span>your family.</span></h2><p className="parents-lead">Choosing an online program is a family decision. We want to make learning goals and communication clear.</p></div>
            <div className="parent-points">
              <div><b>01</b><span><strong>Understand the pathway</strong><small>Know what your child is learning and why it is suitable for their grade.</small></span></div>
              <div><b>02</b><span><strong>Stay connected</strong><small>Ask questions about class schedules and learning activities.</small></span></div>
              <div><b>03</b><span><strong>Celebrate progress</strong><small>Use completed activities and projects to celebrate what your child can do.</small></span></div>
            </div>
          </div>
        </section>

        <section className="section testimonials-section" id="testimonials">
          <div className="container">
            <div className="section-heading">
              <div className="eyebrow">PARENTS & LEARNERS</div>
              <h2>Stories of <span>curiosity and growth.</span></h2>
              <p>Discover what families and learners think about their learning journey.</p>
            </div>
            <div className="testimonial-grid">
              {testimonials.map((item, index) => (
                <article className="testimonial-card" key={index}>
                  <div className="testimonial-stars">★★★★★</div>
                  <p>“{item.quote}”</p>
                  <h3>{item.name}</h3>
                  <small>{item.detail}</small>
                </article>
              ))}
            </div>
            <p className="section-note">These are design placeholders, not actual customer reviews. Replace them with genuine, approved testimonials before publishing.</p>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="container faq-layout">
            <div className="faq-intro"><div className="eyebrow">NEED TO KNOW MORE?</div><h2>Questions parents <span>often ask.</span></h2><p>Still deciding which learning path is right? Send us your question.</p><a className="text-link" href="#contact">Ask a question <span>→</span></a></div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div className="faq-item" key={faq.q}>
                  <button className="faq-question" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                    <span>{faq.q}</span><b>{openFaq === index ? "−" : "+"}</b>
                  </button>
                  {openFaq === index && <p className="faq-answer">{faq.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container">
            <div className="contact-copy">
              <div className="eyebrow light">START A CONVERSATION</div>
              <h2>Let&apos;s find the right learning path for your child.</h2>
              <p>Connect with our team on WhatsApp or Email to discuss suitable programs and next steps.</p>

              <div className="contact-shortcuts">
                <a href="https://wa.me/9779817727901" target="_blank" rel="noopener noreferrer">
                  <span>☏</span><span><b>WhatsApp</b><small>9817727901</small></span>
                </a>
                <a href="mailto:rouniyarmanisha@gmail.com">
                  <span>✉</span><span><b>Email</b><small>rouniyarmanisha@gmail.com</small></span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
