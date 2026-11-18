import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X, Truck, Shovel, HardHat } from "lucide-react";

const PHONE_LINK = "tel:+61410935061";
const PHONE_DISPLAY = "0410 935 061";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const links = [["#crew", "The setup"], ["#jobs", "Jobs"], ["#process", "How it works"], ["#faq", "Questions"]];
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "bg-secondary/95 backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 text-secondary-foreground">
        <a href="#top" className="flex items-center gap-2" data-testid="link-home">
          <span className="grid h-9 w-9 place-items-center bg-primary font-display text-sm">IRB</span>
          <span className="font-display text-lg tracking-tight">Tippers</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
          {links.map(([h, l]) => (
            <a key={h} href={h} className="opacity-80 transition hover:text-accent hover:opacity-100" data-testid={`link-nav-${h.slice(1)}`}>{l}</a>
          ))}
          <a href={PHONE_LINK} className="group inline-flex items-center gap-2 bg-accent px-4 py-2.5 font-bold text-accent-foreground transition hover:bg-primary hover:text-primary-foreground" data-testid="link-nav-quote">
            Call for a quote <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </nav>
        <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} data-testid="button-menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 px-5 pb-6 text-secondary-foreground md:hidden">
          {links.map(([h, l]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="border-b border-white/10 py-3 font-display text-xl">{l}</a>
          ))}
          <a href={PHONE_LINK} onClick={() => setOpen(false)} className="border-b border-white/10 py-3 font-display text-xl">Call for a quote</a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-[100dvh] overflow-hidden bg-secondary text-secondary-foreground">
      <div className="relative mx-auto flex min-h-[100dvh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32">
        <p className="rise font-mono text-xs uppercase tracking-[0.3em] text-accent">Bobcat + tipper + excavator / operated hire</p>
        <h1 className="rise mt-5 font-display text-[clamp(3rem,11vw,9.5rem)] leading-[0.85]" style={{ animationDelay: ".1s" }}>
          We bring<br />the machines.<br /><span className="text-primary">And the driver.</span>
        </h1>
        <div className="rise mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between" style={{ animationDelay: ".25s" }}>
          <p className="max-w-lg text-lg leading-relaxed text-secondary-foreground/85">
            IRB TIPPERS provides operator-included bobcat, tipper and excavator hire for homeowners, landscapers and builders. Call to discuss the right equipment for your job. No dry hire or self-drive.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={PHONE_LINK} className="group inline-flex items-center gap-3 bg-primary px-7 py-4 text-lg font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground" data-testid="link-hero-quote">
              Call for a quote <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Dig", "Clear", "Level", "Load", "Cart away", "Deliver", "Backfill", "Spread"];
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden border-y-4 border-secondary bg-accent py-4 text-accent-foreground" aria-hidden>
      <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-3xl">
        {[...row, ...row].map((w, i) => (
          <span key={i} className="flex items-center gap-10">{w}<span className="h-3 w-3 rotate-45 bg-primary" /></span>
        ))}
      </div>
    </div>
  );
}

function Crew() {
  const items = [
    { icon: HardHat, k: "01", t: "The operator", d: "A driver who runs the gear on your site, so you are not learning a machine on your own block or paying for one sitting idle." },
    { icon: Shovel, k: "02", t: "The bobcat", d: "Operator-run bobcat work for clearing, moving material and preparing a site." },
    { icon: Truck, k: "03", t: "The tipper", d: "Cart-away for spoil and delivery of materials needed for the job." },
    { icon: Shovel, k: "04", t: "The excavator", d: "An operator-run excavator for digging, trenching, site preparation and moving earth." },
  ];
  return (
    <section id="crew" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="reveal md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">The setup</p>
            <h2 className="mt-4 font-display text-5xl leading-[0.9] md:text-7xl">Three machines.<br />One operator.</h2>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">Hire the equipment with an operator included. We match the bobcat, tipper and excavator to the work your site needs.</p>
            <div className="mt-10 border-l-4 border-primary bg-card p-6">
              <p className="font-display text-xl">Not offered</p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li className="flex gap-2"><X className="mt-1 h-4 w-4 text-primary" />Dry hire of machinery</li>
                <li className="flex gap-2"><X className="mt-1 h-4 w-4 text-primary" />Self-drive hire without our operator</li>
              </ul>
            </div>
          </div>
          <div className="md:col-span-7">
            {items.map((it, i) => (
              <div key={it.k} className="reveal group flex gap-6 border-t-2 border-secondary py-8 transition hover:bg-card md:px-6" style={{ transitionDelay: `${i * 0.1}s` }} data-testid={`card-crew-${it.k}`}>
                <span className="font-mono text-sm text-primary">{it.k}</span>
                <div className="flex-1">
                  <h3 className="flex items-center gap-3 font-display text-2xl md:text-3xl"><it.icon className="h-7 w-7 text-primary transition group-hover:-rotate-12" />{it.t}</h3>
                  <p className="mt-3 max-w-lg text-muted-foreground">{it.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Split() {
  return (
    <section className="bg-secondary py-20 text-secondary-foreground md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">One coordinated crew</p>
        <h2 className="mt-5 max-w-5xl font-display text-5xl leading-[0.95] md:text-8xl">
          Bobcat.<br />Tipper.<br />Excavator.<br /><span className="text-primary">One operator.</span>
        </h2>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-secondary-foreground/75">
          Operator-included bobcat, tipper and excavator hire, matched to your job.
        </p>
      </div>
    </section>
  );
}

function Jobs() {
  const jobs = [
    ["Bobcat work", "Site clearing, moving material and preparing areas with an operator-run bobcat."],
    ["Site clearing", "Rubble, overgrowth, old garden beds and general mess loaded out."],
    ["Excavation", "Footings, trenches, garden cut-outs and general digging with an operator-run excavator."],
    ["Levelling", "Cutting and filling to get a block or yard ready for the next trade."],
    ["Spoil removal", "Dug material loaded into the tipper and carted away."],
    ["Material delivery", "Soil, sand, mulch or gravel brought in and spread where it is needed."],
    ["Driveway and slab prep", "Base excavation and spreading before concreters or pavers arrive."],
  ];
  const who = [
    ["Homeowners", "A backyard reno, a new shed pad or a yard that needs clearing. Explain it in plain words and we will work out what is involved."],
    ["Landscapers", "Bulk digging and material moves handled, so your team stays on the finish work."],
    ["Builders", "Site prep and cart-away around your schedule, with an operator who works to the plan."],
  ];
  return (
    <section id="jobs" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display text-5xl leading-[0.9] md:text-7xl">The kind of<br />work we do</h2>
          <p className="max-w-sm text-muted-foreground">Not sure your job fits? Give us a call and describe what you need. If it is not a good match, we will say so.</p>
        </div>
        <div className="mt-14 grid gap-px border-2 border-secondary bg-secondary sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map(([t, d], i) => (
            <a href="#quote" key={t} className="reveal group relative bg-background p-8 transition-colors duration-300 hover:bg-primary hover:text-primary-foreground" style={{ transitionDelay: `${(i % 3) * 0.08}s` }} data-testid={`card-job-${i}`}>
              <span className="font-mono text-xs opacity-60">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-8 font-display text-2xl">{t}</h3>
              <p className="mt-2 text-sm opacity-75">{d}</p>
              <ArrowUpRight className="absolute right-6 top-6 h-5 w-5 opacity-0 transition group-hover:opacity-100" />
            </a>
          ))}
        </div>
        <div className="mt-24 grid gap-10 md:grid-cols-[1fr_2fr]">
          <div className="reveal">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Who it is for</p>
            <h3 className="mt-6 font-display text-4xl leading-tight md:text-5xl">Homeowners.<br />Landscapers.<br />Builders.</h3>
          </div>
          <div className="flex flex-col justify-center">
            {who.map(([t, d], i) => (
              <div key={t} className="reveal grid gap-2 border-b border-border py-8 md:grid-cols-[220px_1fr]" style={{ transitionDelay: `${i * 0.1}s` }}>
                <h3 className="font-display text-3xl text-primary">{t}</h3>
                <p className="text-lg text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    ["Give us a call", "Tell us the suburb, the job and anything about access."],
    ["Talk through the job", "We will discuss what needs doing and answer your questions."],
    ["Quote and timing", "Once we understand the job, you get a quote and we agree on a day together."],
    ["We turn up ready", "The agreed equipment and operator arrive ready to get to work."],
  ];
  return (
    <section id="process" className="relative bg-secondary py-24 text-secondary-foreground md:py-32">
      <div className="hazard absolute inset-x-0 top-0 h-3" />
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="reveal font-display text-5xl leading-[0.9] md:text-7xl">From enquiry<br /><span className="text-accent">to dirt moving</span></h2>
        <ol className="mt-16 grid gap-10 md:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="reveal group" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center border-2 border-accent font-display text-accent transition group-hover:bg-accent group-hover:text-accent-foreground">{i + 1}</span>
                <span className="h-px flex-1 bg-secondary-foreground/20" />
              </div>
              <h3 className="mt-6 font-display text-xl">{t}</h3>
              <p className="mt-2 text-secondary-foreground/70">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Faq() {
  const qs = [
    ["What equipment can I book?", "IRB TIPPERS offers bobcat, tipper and excavator hire with an operator. Call to discuss the right combination for your job. No dry hire or self-drive."],
    ["What areas do you cover?", "Our service area has not been published yet. Call us with your suburb and we will let you know whether we can reach you."],
    ["How much does it cost?", "Every job is different, so we quote once we understand the work, access and what needs to be carted away or brought in."],
    ["What should I have ready when I call?", "Tell us what needs doing, roughly how big the area is, how the machines get in, and whether material is coming in or going out."],
    ["Does calling book a date?", "No. We will discuss the job and quote first, then agree on timing together."],
  ];
  return (
    <section id="faq" className="bg-background py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[1fr_2fr]">
        <h2 className="reveal font-display text-5xl leading-[0.9] md:text-6xl">Straight<br />answers</h2>
        <div>
          {qs.map(([q, a], i) => (
            <details key={q} className="reveal group border-b-2 border-secondary py-6" data-testid={`faq-${i}`}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold transition hover:text-primary">
                {q}
                <span className="grid h-8 w-8 shrink-0 place-items-center bg-secondary text-secondary-foreground transition group-open:rotate-45 group-open:bg-primary">+</span>
              </summary>
              <p className="mt-4 max-w-2xl text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section id="quote" className="relative overflow-hidden bg-primary py-24 text-primary-foreground md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Call for a quote</p>
        <h2 className="mt-4 max-w-5xl font-display text-5xl leading-[0.9] md:text-8xl">Call for a quote.</h2>
        <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">
          Call IRB TIPPERS to discuss bobcat, tipper and excavator hire for your job.
        </p>
        <a href={PHONE_LINK} className="mt-10 inline-flex items-center gap-3 bg-secondary px-7 py-4 text-lg font-bold text-secondary-foreground transition hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground" data-testid="link-call-for-quote">
          Call for a quote <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
        </a>
        <p className="mt-4 font-mono text-lg tracking-wider">{PHONE_DISPLAY}</p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-secondary py-14 text-secondary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-[clamp(3rem,10vw,7rem)] leading-none">IRB <span className="text-primary">Tippers</span></p>
          <p className="mt-3 text-secondary-foreground/70">Bobcat, tipper and excavator hire with an operator.</p>
        </div>
        <div className="text-sm text-secondary-foreground/70">
          <a href={PHONE_LINK} className="font-bold text-accent hover:underline" data-testid="link-footer-quote">Call for a quote: {PHONE_DISPLAY}</a>
          <p className="mt-2">&copy; {new Date().getFullYear()} IRB TIPPERS</p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  useReveal();
  return (
    <main>
      <Nav />
      <Hero />
      <Marquee />
      <Crew />
      <Split />
      <Jobs />
      <Process />
      <Faq />
      <Quote />
      <Footer />
    </main>
  );
}
