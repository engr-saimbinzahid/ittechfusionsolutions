import Link from "next/link";
import {
  isClosedWorkshop,
  publishedCourses,
  publishedWorkshops,
  trainingArtwork,
  trainingHref,
} from "@/features/academy/catalog";
import { TrainingLaptop } from "@/features/landing/components/TrainingLaptop";
import type { Metadata } from "next";
import Image from "next/image";
import {
  InteriorHero,
  InteriorLayout,
  SectionHeading,
} from "@/features/landing/components/InteriorLayout";
import { Arrow } from "@/features/landing/components/Arrow";

export const metadata: Metadata = {
  title: "IT Academy | Courses, Workshops & Diplomas",
  description:
    "Browse practical IT courses, workshops and diploma programs from IT TechFusion Solutions in Multan.",
};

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

export default async function AcademyPage() {
  const [courses, workshops] = await Promise.all([
    publishedCourses(),
    publishedWorkshops(),
  ]);

  return (
    <InteriorLayout>
      <InteriorHero
        title="Build practical skills for a changing industry."
        description="IT courses and hands-on learning from practitioners in Multan, with online study options."
        image="/editorial/heroes/academy.webp"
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
                href={["#courses", "#workshops", "/diplomas"][index]}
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
      <section className="section academy-lab">
        <div className="container split">
          <TrainingLaptop image="/editorial/academy/training-lab.webp" />
          <div>
            <h2>Practice in the lab</h2>
            <p>
              Work through technical exercises with guidance from practitioners.
              Choose a course for structured study or a workshop for a shorter,
              focused session.
            </p>
            <a className="pill" href="#workshops">
              Explore workshops <Arrow />
            </a>
          </div>
        </div>
      </section>
      <section className="section courses-section" id="courses">
        <div className="container">
          <SectionHeading
            title="Course catalog"
            description="Compare subjects and durations, then contact the academy for fee details."
          />
          {courses.length > 0 ? (
            <div className="course-grid">
              {courses.map((course) => (
                <article
                  className="course-row"
                  id={`course-${course.slug}`}
                  key={course.slug}
                >
                  <Image
                    src={trainingArtwork(course.category, course.slug)}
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
                    {course.fee &&
                      !/^contact for fee details$/i.test(course.fee.trim()) && (
                        <p>{course.fee}</p>
                      )}
                    <p>{course.short_description}</p>
                    <Link
                      className="textlink"
                      href={trainingHref("course", course.slug)}
                    >
                      Course details <Arrow diagonal />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="catalog-empty">
              Course information is temporarily unavailable.{" "}
              <Link href="/contact?topic=course">
                Ask the Academy about courses
              </Link>
              .
            </p>
          )}
        </div>
      </section>
      <section id="workshops" className="section workshop-section">
        <div className="container">
          <SectionHeading
            title="Workshops"
            description="Explore focused sessions and past cohorts. Check with the Academy for upcoming dates and availability."
          />
          {workshops.length > 0 ? (
            <div className="workshop-list">
              {workshops.map((workshop) => (
                <article key={workshop.slug} id={workshop.slug}>
                  <div>
                    <p className="catalog-category">{workshop.category}</p>
                    <h3>{workshop.title}</h3>
                    <p>{workshop.short_description}</p>
                    {isClosedWorkshop(workshop) && (
                      <p className="catalog-category">Registration closed</p>
                    )}
                  </div>
                  <div className="workshop-meta">
                    <span>{workshop.date_time}</span>
                    <span>{workshop.duration}</span>
                    <span>{workshop.fee}</span>
                    <Link href={trainingHref("workshop", workshop.slug)}>
                      Workshop details <Arrow diagonal />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="catalog-empty">
              There are no upcoming workshop listings at the moment. Check the{" "}
              <Link href="/contact?topic=workshop">Academy inquiry form</Link>{" "}
              for updates.
            </p>
          )}
        </div>
      </section>
      <section className="section diploma-section">
        <div className="container diploma-banner">
          <div>
            <h2>Looking for a longer study path?</h2>
            <p>Compare six-month, one-year and two-year diploma programs.</p>
          </div>
          <Link className="pill white" href="/diplomas">
            Explore diplomas <Arrow />
          </Link>
        </div>
      </section>
    </InteriorLayout>
  );
}
