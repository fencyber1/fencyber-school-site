import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero, Section } from "@/components/school-shared";
import { Button } from "@/components/ui/button";
import { seoPage } from "@/lib/seo";

export const Route = createFileRoute("/tour")({
  head: () =>
    seoPage({
      title: "School Tour — Buildings & Facilities | Your School Name",
      description:
        "Take a school tour of our campus in Ghana — the entrance, playground, outdoor play areas, classrooms, and library.",
      path: "/tour",
    }),
  component: Tour,
});

const photos = [
  { src: "/images/campus-entrance.jpg", name: "School Gate & Entrance" },
  { src: "/images/outdoor-play.jpg", name: "Playground" },
  { src: "/images/classroom.jpg", name: "Classroom Block" },
  { src: "/images/campus-building.jpg", name: "School Compound" },
  { src: "/images/library.jpg", name: "Library" },
  { src: "/images/sports.jpg", name: "Sports & Activities" },
];

function Tour() {
  return (
    <main>
      <PageHero
        eyebrow="School tour"
        title="Take a look around our school."
        intro="Our entrance, playground, outdoor play areas, classrooms, and library — a first look at our campus in Ghana."
      />
      <Section eyebrow="Buildings & facilities" title="Views of our campus.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {photos.map((photo) => (
            <figure
              key={photo.src}
              className="block aspect-square w-full overflow-hidden rounded-lg border border-ink/10 bg-surface"
            >
              <img
                src={photo.src}
                alt={photo.name}
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            </figure>
          ))}
        </div>
      </Section>
      <Section dark eyebrow="Like what you see?" title="Come and see it in person.">
        <div className="flex flex-col items-start gap-5">
          <p className="max-w-xl leading-relaxed text-paper/70">
            Photos are a start — the real school is even better. Book a visit and walk
            our buildings, meet our teachers, and picture your child here.
          </p>
          <Button
            asChild
            className="h-11 rounded-none bg-action text-action-foreground hover:bg-action/90"
          >
            <Link to="/contact">Book a school tour</Link>
          </Button>
        </div>
      </Section>
    </main>
  );
}
