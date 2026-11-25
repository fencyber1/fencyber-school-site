import { createFileRoute, Link } from "@tanstack/react-router";

import { ArrowRight, CheckCircle2, FileText, MessageSquare, School, UserCheck } from "lucide-react";

import { ContactForm, PageHero, Section } from "@/components/school-shared";

import { Button } from "@/components/ui/button";

import { seoPage } from "@/lib/seo";

export const Route=createFileRoute("/admissions")({head:()=>seoPage({title:"Admissions & Fees — Your School Name",description:"Apply to Your School Name in Ghana — admission forms collected at the premises, requirements, fee structure (one-time registration + 3 termly payments), and enquiry options.",path:"/admissions"}),component:Admissions});

function Admissions(){const steps=[[MessageSquare,"Start a conversation","Tell us what you are looking for and ask any first questions."],[School,"Visit our school","Meet teachers, see classes in action, and experience the campus."],[FileText,"Apply","Complete the application and provide recent school records."],[UserCheck,"Meet & decide","A family visit and a friendly interaction with your child complete the process."]];
return <main>
<PageHero eyebrow="Admissions" title="A clear path to your child’s next chapter." intro="Choosing a school is a big decision. Our admissions experience is designed to feel personal, transparent, and easy to navigate."/>
<Section eyebrow="How to join" title="Four straightforward steps.">
<div className="grid gap-4 lg:grid-cols-4">{steps.map(([Icon,title,text],i)=>{const I=Icon as typeof School;
return <article key={title as string} className="rounded-lg border border-ink/10 bg-surface p-5">
<div className="flex items-center justify-between">
<I className="size-6 text-action"/>
<span className="text-xs font-black text-ink-soft">0{i+1}</span>
</div>
<h2 className="mt-5 text-xl font-black">{title as string}</h2>
<p className="mt-2 text-sm leading-relaxed text-ink-soft">{text as string}</p>
</article>})}</div>
</Section>
<Section dark eyebrow="Application details" title="Know what to expect before you begin.">
<div className="grid gap-5 md:grid-cols-3">{[["Requirements",["Admission forms picked up from the school premises","Child's birth certificate","Health/Immunization cards","A school visit with your child"]],["Fees & payments","Registration is paid once per child, and tuition is charged each term (3 terms a year). Fees vary by class — contact the administrator for the current fee schedule."],["When to apply","Admissions are open. Contact the administrator for deadlines, visit days, and decision dates."]].map(([h,list])=>
<article key={h as string} className="rounded-lg border border-paper/15 bg-paper/10 p-6">
<h3 className="text-xl font-black">{h as string}</h3>{Array.isArray(list)?<ul className="mt-4 space-y-2 text-sm text-paper/70">{(list as string[]).map(x=>
<li key={x} className="flex gap-2">
<CheckCircle2 className="mt-0.5 size-4 shrink-0 text-growth"/>{x}</li>)}</ul>:<div className="mt-4 space-y-4 text-sm text-paper/70">
<p className="leading-relaxed">{list as string}</p>
<div className="flex flex-col gap-2">
<Button asChild className="h-auto rounded-none bg-action py-2.5 text-action-foreground hover:bg-action/90">
<Link to="/contact">Contact admissions</Link>
</Button>
<Button asChild variant="outline" className="h-auto rounded-none border-paper/20 bg-paper/10 py-2.5 text-paper hover:bg-paper/20 hover:text-paper">
<Link to="/contact">See every contact option</Link>
</Button>
</div>
</div>}</article>)}</div>
</Section>
<section className="bg-ink py-16 text-paper">
<div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2">
<div>
<p className="text-xs font-bold uppercase tracking-[0.2em] text-action">Your first step</p>
<h2 className="mt-2 text-3xl font-black">Tell us about your family.</h2>
<p className="mt-4 max-w-lg text-paper/70">Tell us what matters to your family and we will guide you on the next step.</p>
<Button asChild variant="outline" className="mt-6 rounded-none border-paper/20 bg-paper/10 text-paper hover:bg-paper/20 hover:text-paper">
<Link to="/contact">See every contact option <ArrowRight/>
</Link>
</Button>
</div>
<ContactForm/>
</div>
</section>
</main>}
