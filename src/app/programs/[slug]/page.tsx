
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses } from "@/data/courses";


const programs = [
  {
    slug: "early-learning",
    title: "Early Learning & Creative Thinking",
    age: "Kindergarten – Grade 2 | Ages 5–7",
    description: "Build curiosity, confidence and early problem-solving through playful, guided activities.",
    skills: ["Patterns", "Sequencing", "Number sense", "Creative thinking"],
    projects: ["Interactive stories", "Creative activities", "Simple learning games"],
  },
  {
    slug: "creative-coding",
    title: "Creative Coding",
    age: "Grades 3–5 | Ages 8–10",
    description: "Explore block-based programming and learn how instructions, events and loops bring ideas to life.",
    skills: ["Scratch", "Logic", "Animations", "Programming concepts"],
    projects: ["Animated stories", "Simple games", "Interactive quizzes"],
  },
  {
    slug: "digital-innovators",
    title: "Digital Innovators",
    age: "Grades 6–8 | Ages 11–13",
    description: "Move from visual coding to text-based programming, digital creativity and practical projects.",
    skills: ["Python basics", "Web foundations", "Problem solving", "Digital creativity"],
    projects: ["Personal website", "Python mini projects", "Interactive applications"],
  },
  {
    slug: "future-builders",
    title: "Future Builders",
    age: "Grades 9–12 | Ages 14–18",
    description: "Develop deeper technical skills through guided projects, independent thinking and practical application.",
    skills: ["Python", "Web development", "AI foundations", "Project development"],
    projects: ["Portfolio website", "Python applications", "Technology projects"],
  },
  {
    slug: "mathematics-logical-reasoning",
    title: "Mathematics & Logical Reasoning",
    age: "Kindergarten – Grade 12 | Ages 5–18",
    description: "Strengthen mathematical understanding with visual explanations, practice and real-life problem solving.",
    skills: ["Number sense", "Reasoning", "Problem solving", "Mathematical thinking"],
    projects: ["Logic puzzles", "Mathematical challenges", "Problem-solving activities"],
  },
  {
    slug: "ai-robotics-digital-skills",
    title: "AI, Robotics & Digital Skills",
    age: "Grades 5–12 | Ages 10–18",
    description: "Discover how technology works and explore responsible, age-appropriate ways to create with it.",
    skills: ["AI concepts", "Digital literacy", "Design thinking", "Technology exploration"],
    projects: ["AI-inspired projects", "Robotics activities", "Technology prototypes"],
  },
];

export function generateStaticParams() {
  const programSlugs = programs.map((program) => ({
    slug: program.slug,
  }));
  const courseSlugs = courses.map((course) => ({
    slug: course.slug,
  }));
  return [...programSlugs, ...courseSlugs];
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const program = programs.find((item) => item.slug === slug);
  const course = courses.find((item) => item.slug === slug);

  if (!program && !course) {
    notFound();
  }

  const title = program ? program.title : course!.title;
  const eyebrow = program
    ? "KODE QRAFT LEARNING PROGRAM"
    : `${course!.level.toUpperCase()} · ${course!.levelName.toUpperCase()}`;
  const subtitle = program
    ? program.age
    : `Grades ${course!.grades} | ${course!.lessons} lessons | Platform: ${course!.platform}`;
  const description = program ? program.description : course!.description;

  return (
    <main className="program-detail-page">
      <section className="program-detail-hero">
        <div className="container page-hero-grid">
          <div>
            <Link href="/programs" className="back-home">
              ← Back to Programs
            </Link>

            <div className="eyebrow">{eyebrow}</div>

            <h1>{title}</h1>

            <p className="program-age">{subtitle}</p>

            <p className="program-description">{description}</p>

            <a
              href="https://wa.me/9779763376261"
              target="_blank"
              rel="noopener noreferrer"
              className="program-enquiry-button"
            >
              Enquire About This Program →
            </a>
          </div>

          <div className="page-hero-media">
            <img
              src={course ? course.image : "/programs-banner.jpg"}
              alt={title}
              className="program-detail-image"
            />
          </div>
        </div>
      </section>

      {program ? (
        <section className="program-detail-content">
          <div>
            <h2>What Will Students Learn?</h2>
            <ul>
              {program.skills.map((skill) => (
                <li key={skill}>✓ {skill}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Example Projects</h2>
            <ul>
              {program.projects.map((project) => (
                <li key={project}>✦ {project}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : (
        <section className="program-detail-content">
          <div>
            <h2>Ideal For</h2>
            <p>{course!.idealFor}</p>
          </div>

          <div>
            <h2>Course Details</h2>
            <ul>
              <li>✓ Level: {course!.level} ({course!.levelName})</li>
              <li>✓ Grades: {course!.grades}</li>
              <li>✓ Lessons: {course!.lessons}</li>
              <li>✓ Platform: {course!.platform}</li>
            </ul>
          </div>
        </section>
      )}

      <section className="program-detail-cta">
        <h2>Ready to Start Learning?</h2>
        <p>
          Let your child explore, create and build confidence with Kode Qraft.
        </p>

        <a
          href="https://wa.me/9779763376261"
          target="_blank"
          rel="noopener noreferrer"
        >
          Contact Us on WhatsApp
        </a>
      </section>
    </main>
  );
}

