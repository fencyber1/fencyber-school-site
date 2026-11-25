import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Award, BookOpen, ShieldCheck, Users } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { ContactForm, Section } from "@/components/school-shared";
import { JsonLd, MOTTO, SITE_NAME, seoPage, schoolSchema } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => seoPage({
    title: "Your School Name, Ghana | Creche to JHS",
    description:
      "Your School Name — a school in Ghana offering Creche to JHS with a caring, child-centred approach to learning.",
    path: "/",
  }),
  component: Index,
});

const HERO_VERBS = ["Lead", "Thrive", "Shine", "Soar"] as const;

function RotatingHeroVerb() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % HERO_VERBS.length);
    }, 2500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <span className="sr-only">Lead</span>
      <span key={HERO_VERBS[index]} aria-hidden="true" className="animate-word-in">
        {HERO_VERBS[index]}
      </span>
    </>
  );
}

const testimonials = [
  [
    "The teachers know my child as an individual. We have watched confidence grow alongside the academics, and that means everything to us.",
    "Parent of a Primary 4 pupil",
  ],
  [
    "I left with strong study habits and friendships I still keep. The school gave me a foundation I have carried into secondary school and beyond.",
    "Former student, Class of 20XX",
  ],
] as const;

function Index() {
  return (
    <main>
      <JsonLd data={schoolSchema} />
      <section className="relative overflow-hidden bg-ink text-paper">
        <img
          src="/images/hero-classroom.jpg"
          alt="Students learning in a bright classroom"
          width={1400}
          height={933}
          className="absolute inset-0 size-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:py-32 lg:py-40">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-paper/90"><span className="h-px w-10 bg-action" /> Creche to JHS · Ghana</p>
          <h1 className="mt-6 max-w-5xl text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">Learn. Grow. <span className="font-serif font-medium italic text-action"><RotatingHeroVerb />{" "}together.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/75 sm:text-lg">At {SITE_NAME}, we believe every child's future begins with a strong foundation. From Creche to JHS, we nurture each child's potential through hands-on learning, strong academics, and values that last a lifetime.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Button asChild className="h-11 rounded-none bg-action text-action-foreground hover:bg-action/90"><Link to="/contact">Contact Admissions <ArrowRight /></Link></Button><Button asChild variant="outline" className="h-11 rounded-none border-paper/20 bg-paper/10 text-paper hover:bg-paper/20 hover:text-paper"><Link to="/programs">Explore programs</Link></Button></div>
        </div>
      </section>
      <Section eyebrow="Why our school" title="The confidence parents look for. The opportunity children deserve."><div className="grid gap-5 md:grid-cols-4">{[[BookOpen,"Ambitious learning","A curriculum that builds mastery, curiosity, and independent thought."],[Users,"Known personally","Small classes and attentive teachers help every child feel seen."],[ShieldCheck,"Safe & supported","Pastoral care and clear safeguarding shape every school day."],[Award,"Beyond the classroom","Arts, sport, leadership, and service reveal new strengths."]].map(([Icon,title,text]) => { const ItemIcon = Icon as typeof BookOpen; return <article key={String(title)} className="rounded-lg border border-ink/10 bg-surface p-6"><ItemIcon className="size-6 text-action" /><h3 className="mt-4 text-lg font-extrabold">{String(title)}</h3><p className="mt-2 text-sm leading-relaxed text-ink-soft">{String(text)}</p></article>; })}</div><div className="mt-8 border-l-4 border-action bg-surface p-6 sm:p-8"><h3 className="text-xl font-black sm:text-2xl">{MOTTO}</h3><p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">At {SITE_NAME}, our motto shapes every school day — from a child's first steps in Creche to graduation day in JHS.</p></div></Section>
      <Section eyebrow="School in Ghana" title="What a great school in Ghana looks like."><div className="grid gap-8 lg:grid-cols-2"><div className="space-y-4 leading-relaxed text-ink-soft"><p>Choosing a school in Ghana is one of the most important decisions a family makes. The years from Creche to JHS shape how a child learns, relates to others, and sees themselves. At {SITE_NAME}, we walk that whole journey with your child.</p><p>Our school blends the Ghana curriculum with hands-on, child-centred learning — discovery and practical life in the early years, growing into strong academics, BECE preparation, and leadership in Primary and JHS.</p><p>With a warm and homely environment in Accra, and teachers who genuinely care, {SITE_NAME} gives your child the strongest possible start — and gives you complete peace of mind.</p><Button asChild variant="link" className="mt-2 px-0 text-trust"><Link to="/programs">Explore our programs <ArrowRight /></Link></Button></div><div className="grid gap-3 sm:grid-cols-2">{["Ghana curriculum + child-centred learning","Small, attentive classes","Accra, Ghana","Safe & homely environment"].map(x=><div key={x} className="border-l-4 border-action bg-surface p-5 font-bold">{x}</div>)}</div></div></Section>
      <Section eyebrow="Academic programs" title="Four stages, one promise: children who thrive."><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[["Creche","Gentle first steps","Warm care, sensory play, music, and gentle routines for our youngest."],["Nursery & Kindergarten","Confident little explorers","Phonics, numbers through play, art, and growing independence."],["Primary","Strong foundations","English, Mathematics, Science and ICT with sound moral training."],["JHS","Ready for secondary school","Full BECE preparation, guidance, and leadership."]].map(([name,ages,text]) => <article key={name} className="relative overflow-hidden rounded-lg border border-ink/10 bg-surface p-6"><div className="absolute -right-10 -top-10 size-28 -skew-x-12 bg-trust/10"/><p className="text-xs font-bold uppercase tracking-[0.18em] text-trust">{name}</p><h3 className="mt-3 text-xl font-black">{ages}</h3><p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p></article>)}</div><Button asChild variant="link" className="mt-5 px-0 text-trust"><Link to="/programs">View full curriculum <ArrowRight /></Link></Button></Section>
      <Section eyebrow="Parent voices" title="What families say."><div className="grid gap-5 md:grid-cols-2">{testimonials.map(([quote, attribution]) => <figure key={attribution} className="rounded-lg border border-ink/10 bg-surface p-6 sm:p-7"><span aria-hidden="true" className="block font-serif text-5xl leading-none text-action">“</span><blockquote className="mt-2 font-serif text-xl leading-relaxed text-ink">{quote}</blockquote><figcaption className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-ink-soft">{attribution}</figcaption></figure>)}</div></Section>
      <Section dark eyebrow="Campus life" title="A campus that feels like home, built for growth."><div className="grid items-center gap-10 lg:grid-cols-2"><div className="skew-x-3 overflow-hidden rounded-xl border border-paper/20 bg-paper/10 p-2"><img src="/images/campus-building.jpg" alt="School building and grounds" width={1400} height={933} loading="lazy" className="aspect-[4/3] w-full object-cover" /></div><div><Button asChild className="mt-6 rounded-none bg-action text-action-foreground"><Link to="/campus">Explore campus <ArrowRight /></Link></Button></div></div></Section>
      <section className="relative overflow-hidden bg-ink py-16 text-paper"><div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-action">Admissions</p><h2 className="mt-2 text-3xl font-black sm:text-4xl">Ready to picture your child at {SITE_NAME}?</h2><p className="mt-4 max-w-lg leading-relaxed text-paper/70">Tell us what matters to your family. An admissions adviser will help you understand the next step.</p><ul className="mt-6 space-y-2 text-sm text-paper/75"><li>✓ Personal campus tour</li><li>✓ Clear application guidance</li><li>✓ Fee and support conversation</li></ul></div><ContactForm compact /></div></section>
    </main>
  );
}
