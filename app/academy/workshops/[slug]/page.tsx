import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  isClosedWorkshop,
  publishedWorkshops,
} from "@/features/academy/catalog";
import { TrainingDetail } from "@/features/academy/TrainingDetail";
import { InteriorLayout } from "@/features/landing/components/InteriorLayout";

export async function generateStaticParams() {
  const records = await publishedWorkshops();
  return records.length
    ? records.map(({ slug }) => ({ slug }))
    : [{ slug: "docker-kubernetes-ci-cd-bootcamp" }];
}

type Props = PageProps<"/academy/workshops/[slug]">;

async function findTraining(slug: string) {
  return (await publishedWorkshops()).find((item) => item.slug === slug);
}

export async function generateMetadata({ params }: Props) {
  const record = await findTraining((await params).slug);
  return {
    title: `${record?.title ?? "Workshop Details"} | IT TechFusion Academy`,
    description: record?.short_description,
  };
}

export default function WorkshopPage({ params }: Props) {
  return (
    <InteriorLayout>
      <Suspense
        fallback={
          <p className="container studio-section" role="status">
            Loading workshop details…
          </p>
        }
      >
        <WorkshopContent params={params} />
      </Suspense>
    </InteriorLayout>
  );
}

function readItems(value?: string | null): string[] {
  if (!value) return [];
  try {
    const items: unknown = JSON.parse(value);
    return Array.isArray(items)
      ? items.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

async function WorkshopContent({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  const workshop = (await publishedWorkshops()).find(
    (item) => item.slug === slug,
  );
  if (!workshop) notFound();
  const closed = isClosedWorkshop(workshop);

  return (
    <TrainingDetail
      kind="workshop"
      slug={slug}
      title={workshop.title}
      category={workshop.category}
      description={workshop.full_description || workshop.short_description}
      closed={closed}
      facts={[
        ["Subject", workshop.category],
        ["Schedule", workshop.schedule_details || workshop.date_time],
        ["Duration", workshop.duration],
        ["Format", workshop.mode],
        ["Instructor", workshop.instructor],
        ["Fee", workshop.fee || "Ask the Academy"],
        [
          "Registration",
          closed
            ? "Closed for this cohort"
            : "Ask the Academy about availability",
        ],
      ]}
      sections={[
        {
          title: "Learning objectives",
          items: readItems(workshop.objectives_json),
        },
        {
          title: "Workshop outline",
          items: readItems(workshop.outline_json),
          ordered: true,
        },
      ]}
    />
  );
}
