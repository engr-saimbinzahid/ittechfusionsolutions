import type { Metadata } from "next";
import Image from "next/image";
import {
  InteriorHero,
  InteriorLayout,
  SectionHeading,
} from "@/features/landing/components/InteriorLayout";
import { Arrow } from "@/features/landing/components/Arrow";
import { Course, Workshop, getCatalog } from "@/features/landing/data/catalog";
import { site } from "@/features/landing/data/content";

export const metadata: Metadata = {
  title: "IT Academy | Courses, Workshops & Diplomas",
  description:
    "Browse practical IT courses, workshops and diploma programs from IT TechFusion Solutions in Multan.",
};

const courseImages = [
  "card_cybersecurity",
  "card_webdev",
  "card_devops",
  "card_ai_agent",
  "card_data_analytics",
];
const learningFormats = [
  [
    "Courses",
    "Build focused technical skills through structured, practitioner-led study.",
  ],
  [
    "Workshops",
    "Practice a defined skill in short, guided sessions and live labs.",
  ],
  [
    "Diploma programs",
    "Explore longer-form technical study and career qualifications.",
  ],
];

function courseImage(index: number) {
  return courseImages[index % courseImages.length];
}

export default async function AcademyPage() {
  const [allCourses, allWorkshops] = await Promise.all([
    getCatalog<Course>("courses"),
    getCatalog<Workshop>("workshops"),
  ]);
  const courses = allCourses
    .filter((course) => course.is_published === 1)
    .slice(0, 6);
  const workshops = allWorkshops
    .filter(
      (workshop) =>
        workshop.is_published === 1 &&
        !workshop.date_time?.includes("Completed"),
    )
    .slice(0, 3);

  return (
    <InteriorLayout>
      <InteriorHero
        title="Build practical skills for a changing industry."
        description="IT courses and hands-on learning from practitioners in Multan, with online study options."
        image="/landing/hero_cyber_soc.webp"
      >
        <a className="pill white" href="#courses">
          Explore courses <Arrow />
        </a>
      </InteriorHero>
      <section className="section">
        <div className="container">
          <SectionHeading
            title="One academy, several ways to learn"
            description="Choose a course, join a workshop or explore a diploma program."
          />
          <div className="learning-formats">
            {learningFormats.map(([title, description], index) => (
              <a
                className="learning-format"
                key={title}
                href={
                  index === 0
                    ? "#courses"
                    : site +
                      "/" +
                      (index === 1 ? "workshops" : "diplomas") +
                      ".html"
                }
              >
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <strong>
                  Explore <Arrow diagonal />
                </strong>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="section courses-section" id="courses">
        <div className="container">
          <SectionHeading
            title="Featured courses"
            description="A selection from the current published course catalog."
          />
          {courses.length > 0 ? (
            <div className="course-grid">
              {courses.map((course, index) => (
                <article className="course-row" key={course.slug}>
                  <Image
                    src={`/landing/${courseImage(index)}.webp`}
                    alt=""
                    width={460}
                    height={290}
                    sizes="(max-width:650px) 90vw, (max-width:1000px) 45vw, 30vw"
                  />
                  <div>
                    <p className="catalog-category">
                      {course.category}
                      {course.duration ? ` · ${course.duration}` : ""}
                    </p>
                    <h3>{course.title}</h3>
                    <p>{course.short_description}</p>
                    <a
                      className="textlink"
                      href={site + "/courses.html#course-" + course.slug}
                    >
                      Course details <Arrow diagonal />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="catalog-empty">
              Course information is temporarily unavailable.{" "}
              <a href={site + "/courses.html"}>Browse the course catalog</a>.
            </p>
          )}
          <a className="pill" href={site + "/courses.html"}>
            Browse all courses <Arrow />
          </a>
        </div>
      </section>
      <section id="workshops" className="section workshop-section">
        <div className="container">
          <SectionHeading
            title="Upcoming workshops"
            description="Short, focused sessions built around guided practice."
          />
          {workshops.length > 0 ? (
            <div className="workshop-list">
              {workshops.map((workshop) => (
                <article key={workshop.slug}>
                  <div>
                    <p className="catalog-category">{workshop.category}</p>
                    <h3>{workshop.title}</h3>
                    <p>{workshop.short_description}</p>
                  </div>
                  <div className="workshop-meta">
                    <span>{workshop.date_time}</span>
                    <span>{workshop.duration}</span>
                    <span>{workshop.fee}</span>
                    <a href={site + "/workshops.html#" + workshop.slug}>
                      Workshop details <Arrow diagonal />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="catalog-empty">
              There are no upcoming workshop listings at the moment. Check the{" "}
              <a href={site + "/workshops.html"}>workshop page</a> for updates.
            </p>
          )}
        </div>
      </section>
      <section className="section diploma-section">
        <div className="container diploma-banner">
          <div>
            <h2>Looking for a longer study path?</h2>
            <p>
              Explore diploma programs and career qualifications in the existing
              academy catalog.
            </p>
          </div>
          <a className="pill white" href={site + "/diplomas.html"}>
            Explore diplomas <Arrow />
          </a>
        </div>
      </section>
    </InteriorLayout>
  );
}
