import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";

import { PageHero, Section } from "@/components/school-shared";
import { Button } from "@/components/ui/button";
import { seoPage } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: () =>
    seoPage({
      title: "Photo Gallery | Your School Name",
      description:
        "See life at our school in Ghana — classrooms, outdoor play, reading, and school events from Creche to JHS.",
      path: "/gallery",
    }),
  component: Gallery,
});

const photos: Array<{ src: string; alt: string }> = [
  { src: "/images/hero-classroom.jpg", alt: "Students and a teacher in a classroom" },
  { src: "/images/classroom.jpg", alt: "A bright, tidy classroom with desks" },
  { src: "/images/outdoor-play.jpg", alt: "Children playing together outdoors" },
  { src: "/images/reading.jpg", alt: "Books, pencils, and alphabet blocks on a table" },
  { src: "/images/library.jpg", alt: "Library reading area with bookshelves" },
  { src: "/images/students-arrival.jpg", alt: "Young pupils arriving at school with backpacks" },
  { src: "/images/graduation.jpg", alt: "Students celebrating graduation" },
  { src: "/images/early-blocks.jpg", alt: "A child stacking colourful blocks" },
];

function Gallery() {
  return (
    <main>
      <PageHero
        eyebrow="School gallery"
        title="Life at our school."
        intro="Classrooms, outdoor play, reading corners, and celebrations — a look inside our school in Ghana."
      />
      <Section eyebrow="Photo gallery" title="A glimpse of every school day.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {photos.map((photo) => (
            <figure
              key={photo.src}
              className="block aspect-square w-full overflow-hidden rounded-lg border border-ink/10 bg-surface"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
                className="size-full object-cover"
              />
            </figure>
          ))}
        </div>
        <div className="mt-8">
          <Button asChild className="rounded-none bg-action text-action-foreground hover:bg-action/90">
            <Link to="/contact">Book a school visit</Link>
          </Button>
        </div>
      </Section>
    </main>
  );
}
