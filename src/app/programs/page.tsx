
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { courses, levels } from "@/data/courses";

export default function ProgramsPage() {
  const [selectedLevel, setSelectedLevel] = useState("All");

  const visibleCourses = useMemo(() => {
    if (selectedLevel === "All") return courses;

    return courses.filter(
      (course) => course.level === selectedLevel
    );
  }, [selectedLevel]);

  return (
    <main className="inner-page">
      <section className="programs-page-hero">
        <div className="container page-hero-grid">
          <div>
            <div className="eyebrow">KODE QRAFT LEARNING PATHWAY</div>
            <h1>
              Find the right course.
              <span> Build what comes next.</span>
            </h1>
            <p>
              Four learning levels, from first coding steps to Python,
              AI and machine learning. Every lesson is live online
              and designed for the learner&apos;s grade.
            </p>
          </div>
          <div className="page-hero-media">
            <img
              src="/programs-banner.jpg"
              alt="Students collaborating on coding and robotics projects"
              className="page-hero-image"
            />
          </div>
        </div>
      </section>

      <section className="container program-levels">
        <div className="level-grid">
          {levels.map((level) => (
            <article className="level-card" key={level.id}>
       <span>{level.id}</span>
              <h2>{level.name}</h2>
              <p>Grades {level.grades}</p>
              <p>{level.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container programs-list-section">
        <div className="section-heading">
          <div className="eyebrow">EXPLORE OUR COURSES</div>
          <h2>Choose a learning path</h2>
          <p>
            Select your grade level to see the courses available
            for your learning journey.
          </p>
        </div>

        <div className="program-filter">
          {["All", "Level 1", "Level 2", "Level 3", "Level 4"].map(
            (level) => (
              <button
                key={level}
                type="button"
                className={selectedLevel === level ? "active" : ""}
                onClick={() => setSelectedLevel(level)}
              >
                {level === "All"
                  ? "All Courses"
                  : `${level} · ${levels.find((item) => item.id === level)?.name}`}
              </button>
            )
          )}
        </div>

        <div className="course-grid">
          {visibleCourses.map((course) => (
            <article className="course-card" key={course.slug}>
              <div className="course-card-media">
                <img
                  src={course.image}
                  alt={course.title}
                  className="course-card-image"
                />
                <span className="course-card-badge">{course.levelName}</span>
                {course.optional && (
                  <span className="course-card-badge optional">Optional</span>
                )}
              </div>

              <div className="course-body">
                <h3>{course.title}</h3>
                <p>{course.description}</p>

                <div className="course-meta">
                  <span>Grades {course.grades}</span>
                  <span>{course.lessons} lessons</span>
                </div>

                <p className="course-platform">
                  Platform: {course.platform}
                </p>

                <Link
                  href={`/programs/${course.slug}`}
                  className="course-link"
                >
                  Explore course <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container additional-learning">
        <div className="section-heading">
          <div className="eyebrow">MORE WAYS TO LEARN</div>
          <h2>Learning beyond coding</h2>
          <p>
            Kode Qraft also offers additional learning support
            for different interests and goals.
          </p>
        </div>

        <div className="level-grid">
          <article className="level-card">
            <h3>Math Section</h3>
            <p>Math support for every grade, KG to Grade 12.</p>
          </article>
          <article className="level-card">
            <h3>Special Classes</h3>
            <p>Focused classes on a topic, project or goal.</p>
          </article>
          <article className="level-card">
            <h3>One-to-One Coding</h3>
            <p>Private sessions with a dedicated teacher.</p>
          </article>
          <article className="level-card">
            <h3>Himalayan Heritage</h3>
            <p>Creative coding classes exploring Himalayan stories and culture.</p>
          </article>
        </div>
      </section>

      <section className="program-cta">
        <div className="container">
          <h2>Not sure which course is right?</h2>
          <p>Tell us your child&apos;s grade and interests. We can help you choose.</p>
          <Link href="/#contact" className="primary-button">
            Enquire now
          </Link>
        </div>
      </section>
    </main>
  );
}
