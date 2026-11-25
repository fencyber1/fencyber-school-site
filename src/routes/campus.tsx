import { createFileRoute } from "@tanstack/react-router";

import { PageHero, Section } from "@/components/school-shared";

import { seoPage } from "@/lib/seo";

export const Route=createFileRoute("/campus")({head:()=>seoPage({title:"Campus & Facilities — Your School Name",description:"Tour the classrooms, library, play areas and outdoor spaces at Your School Name — a safe, well-equipped school for Creche to JHS in Ghana.",path:"/campus"}),component:Campus});

const spaces=[
 ["Classroom learning","Welcoming spaces for guided learning, creativity, and collaborative discovery.","/images/classroom.jpg","Bright, tidy classroom with desks and a chalkboard"],
 ["Reading & learning","Colourful resources and shared reading help young learners build confidence together.","/images/library.jpg","Library and reading space with bookshelves and tables"],
 ["Sport & outdoor learning","A dedicated outdoor area designed for movement, coordination, and active play.","/images/outdoor-play.jpg","Children playing together outdoors"],
] as const;

function Campus(){
return <main>
<PageHero eyebrow="Facilities & campus" title="See where your child will spend their day." intro="Bright learning spaces and active outdoor areas designed around children."/>
<Section eyebrow="Campus tour" title="Spaces that make possibility visible.">
<div className="space-y-12">{spaces.map(([title,text,src,alt],i)=>
<article key={title} className="grid items-center gap-7 lg:grid-cols-2">
<div className={`overflow-hidden rounded-lg border border-ink/10 ${i%2?"lg:order-2":""}`}>
<img src={src} alt={alt} width={1400} height={933} loading="lazy" className="aspect-[16/10] w-full object-cover"/>
</div>
<div>
<p className="text-xs font-bold uppercase tracking-[0.18em] text-action">0{i+1}</p>
<h2 className="mt-2 text-3xl font-black">{title}</h2>
<p className="mt-3 max-w-lg leading-relaxed text-ink-soft">{text}</p>
</div>
</article>)}</div>
</Section>
<Section dark eyebrow="Care & safety" title="Designed so children can focus on learning.">
<div className="grid gap-4 md:grid-cols-3">{["Secure visitor entry and supervised arrival","CCTV monitoring across the facility","Age-appropriate play and learning equipment","Clean, well-ventilated rooms that feel like home","Age-appropriate wellbeing and medical support","Clearly zoned learning and recreation spaces"].map(x=>
<div key={x} className="rounded-lg border border-paper/15 bg-paper/10 p-6 font-bold">✓ {x}</div>)}</div>
</Section>
</main>}
