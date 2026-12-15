import { Suspense } from "react";
import { notFound } from "next/navigation";
import { publishedCourses } from "@/features/academy/catalog";
import { TrainingDetail } from "@/features/academy/TrainingDetail";
import { InteriorLayout } from "@/features/landing/components/InteriorLayout";

export async function generateStaticParams() {
  const records = await publishedCourses();
  return records.length
    ? records.map(({ slug }) => ({ slug }))
    : [{ slug: "cybersecurity-fundamentals" }];
}

type Props = PageProps<"/academy/courses/[slug]">;

async function findTraining(slug: string) {
  return (await publishedCourses()).find((item) => item.slug === slug);
}

export async function generateMetadata({ params }: Props) {
  const record = await findTraining((await params).slug);
  return {
    title: `${record?.title ?? "Course Details"} | IT TechFusion Academy`,
    description: record?.short_description,
  };
}

export default function CoursePage({ params }: Props) {
  return (
    <InteriorLayout>
      <Suspense
        fallback={
          <p className="container studio-section" role="status">
            Loading course details…
          </p>
        }
      >
        <CourseContent params={params} />
      </Suspense>
    </InteriorLayout>
  );
}

async function CourseContent({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  const course = await findTraining(slug);
  if (!course) notFound();

  return (
    <TrainingDetail
      kind="course"
      slug={slug}
      title={course.title}
      category={course.category}
      description={course.full_description || course.short_description}
      facts={[
        ["Subject", course.category],
        ["Duration", course.duration],
        ["Level", course.difficulty],
        ["Schedule", course.schedule],
        ["Instructor", course.instructor],
        ["Fee", course.fee || "Ask the Academy"],
      ]}
      sections={[
        { title: "What you’ll learn", items: course.learning_outcomes },
        { title: "Curriculum", items: course.curriculum, ordered: true },
        { title: "Prerequisites", items: course.prerequisites },
      ]}
    />
  );
}
