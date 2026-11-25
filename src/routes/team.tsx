import { createFileRoute } from "@tanstack/react-router"; import { UserRound } from "lucide-react"; import { PageHero, Section } from "@/components/school-shared"; import { SITE_NAME, seoPage } from "@/lib/seo";
export const Route=createFileRoute("/team")({head:()=>seoPage({title:"Meet the Team — Your School Name",description:"Meet the leadership and teaching team at Your School Name — experienced educators supporting children from Creche to JHS in Ghana.",path:"/team"}),component:Team});

const roles = [
  ["Headteacher", "Leads the school with a focus on high expectations, pastoral care, and steady progress for every child."],
  ["Assistant Headteacher", "Supports teaching and learning across the school, with day-to-day care for pupils and staff."],
  ["Head of Academics", "Oversees curriculum planning, assessment, and the professional development of our teachers."],
] as const;

function Team(){return <main>
<PageHero eyebrow="Meet the team" title="Trust begins with the people who show up every day." intro={`${SITE_NAME} is led by an experienced educator, supported by caring teachers from Creche to JHS.`}/>
<Section eyebrow="Leadership" title="Led with experience.">
<div className="grid gap-5 md:grid-cols-3">
{roles.map(([role, text]) =>
<article key={role} className="overflow-hidden rounded-lg border border-ink/10 bg-surface">
<div className="grid aspect-[4/5] w-full place-items-center bg-paper-2 text-ink/20" role="img" aria-label={`${role} placeholder avatar`}><UserRound className="size-24" strokeWidth={1.25}/></div>
<div className="p-5">
<h2 className="text-xl font-black">{role}</h2>
<p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-action">Leadership team</p>
<p className="mt-3 text-sm leading-relaxed text-ink-soft">{text}</p>
</div>
</article>)}
</div>
</Section>
<Section dark eyebrow="Our standard" title="Great teaching is personal.">
<div className="grid gap-4 md:grid-cols-3">{["Subject expertise that brings learning alive","Pastoral attention that notices the whole child","Ongoing development, reflection, and collaboration"].map(x=>
<div key={x} className="rounded-lg border border-paper/15 bg-paper/10 p-6 font-bold">{x}</div>)}</div>
</Section>
</main>}
