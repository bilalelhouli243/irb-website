import { useEffect, useRef, useState, type FormEvent } from "react";
import { useCreateEnquiry } from "@workspace/api-client-react";
import { ArrowRight, ArrowUpRight, Check, Loader2, Menu, X, Truck, Shovel, HardHat, ClipboardList, AlertTriangle } from "lucide-react";

const BASE = import.meta.env.BASE_URL;
const img = (n: string) => `${BASE}images/${n}`;

const SERVICES = [
  "Site clearing",
  "Excavation and digging",
  "Levelling and site prep",
  "Soil and spoil removal",
  "Landscape supply delivery",
  "Driveway and slab prep",
  "Pool and trench backfill",
  "Something else",
];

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
          <a href="#quote" className="group inline-flex items-center gap-2 bg-accent px-4 py-2.5 font-bold text-accent-foreground transition hover:bg-primary hover:text-primary-foreground" data-testid="link-nav-quote">
            Get a quote <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </a>
        </nav>
        <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} data-testid="button-menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 px-5 pb-6 text-secondary-foreground md:hidden">
          {[...links, ["#quote", "Get a quote"]].map(([h, l]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="border-b border-white/10 py-3 font-display text-xl">{l}</a>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-[100dvh] overflow-hidden bg-secondary text-secondary-foreground">
      <img src={img("hero-volvo-kubota.jpg")} alt="Big white Volvo tipper truck with an orange Kubota bobcat parked beside it" className="absolute inset-0 h-full w-full object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-secondary/30" />
      <div className="relative mx-auto flex min-h-[100dvh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32">
        <p className="rise font-mono text-xs uppercase tracking-[0.3em] text-accent">Operator + posi-track + tipper / one booking</p>
        <h1 className="rise mt-5 font-display text-[clamp(3rem,11vw,9.5rem)] leading-[0.85]" style={{ animationDelay: ".1s" }}>
          We bring<br />the machines.<br /><span className="text-primary">And the driver.</span>
        </h1>
        <div className="rise mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between" style={{ animationDelay: ".25s" }}>
          <p className="max-w-lg text-lg leading-relaxed text-secondary-foreground/85">
            IRB TIPPERS is a new earthmoving crew for homeowners, landscapers and builders. You get an operator, a posi-track bobcat and a tipper truck turning up together. No dry hire. No self-drive. No juggling three bookings.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#quote" className="group inline-flex items-center gap-3 bg-primary px-7 py-4 text-lg font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:bg-accent hover:text-accent-foreground" data-testid="link-hero-quote">
              Tell us about your job <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
            </a>
            <a href="#crew" className="inline-flex items-center gap-2 border border-secondary-foreground/40 px-6 py-4 font-semibold transition hover:border-accent hover:text-accent" data-testid="link-hero-setup">See the setup</a>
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
    { icon: Shovel, k: "02", t: "The posi-track bobcat", d: "A tracked loader that spreads its weight, handles soft ground better than wheels and gets into tighter backyard access." },
    { icon: Truck, k: "03", t: "The tipper truck", d: "Spoil goes straight in the tray and off site. Material for the job can come in the same way." },
  ];
  return (
    <section id="crew" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="reveal md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">The setup</p>
            <h2 className="mt-4 font-display text-5xl leading-[0.9] md:text-7xl">Three parts.<br />One crew.</h2>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">This is not equipment rental. We do not hand over keys. Every booking is the full combination, working as one unit from first bucket to last load out.</p>
            <div className="mt-10 border-l-4 border-primary bg-card p-6">
              <p className="font-display text-xl">Not offered</p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li className="flex gap-2"><X className="mt-1 h-4 w-4 text-primary" />Dry hire of machinery</li>
                <li className="flex gap-2"><X className="mt-1 h-4 w-4 text-primary" />Self-drive or wet hire without our operator</li>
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
    <section className="grid bg-secondary text-secondary-foreground md:grid-cols-2">
      <div className="group relative h-[60vh] overflow-hidden md:h-[80vh]">
        <img src={img("track.jpg")} alt="Posi-track tracks and bucket levelling dirt" className="h-full w-full object-cover transition duration-1000 group-hover:scale-105" />
        <span className="absolute bottom-5 left-5 bg-secondary px-3 py-1 font-mono text-xs uppercase tracking-widest">Posi-track on the ground</span>
      </div>
      <div className="group relative h-[60vh] overflow-hidden md:h-[80vh]">
        <img src={img("tipper.jpg")} alt="Tipper truck with tray raised unloading soil" className="h-full w-full object-cover transition duration-1000 group-hover:scale-105" />
        <span className="absolute bottom-5 left-5 bg-primary px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary-foreground">Tipper on the road</span>
      </div>
    </section>
  );
}

function Jobs() {
  const jobs = [
    ["Site clearing", "Rubble, overgrowth, old garden beds and general mess loaded out."],
    ["Excavation", "Footings prep, trenches, garden cut-outs and general digging."],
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
          <p className="max-w-sm text-muted-foreground">Not sure your job fits? Describe it in the enquiry form. If it is not a good match, we will say so.</p>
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
            <img src={img("levelled.jpg")} alt="Freshly levelled backyard ready for landscaping" className="mt-6 aspect-[4/5] w-full object-cover" />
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
    ["Send the details", "Use the form below. Tell us the suburb, the job and anything about access."],
    ["We get back to you", "We review the enquiry and contact you on the number you give us to talk it through."],
    ["Quote and timing", "Once we understand the job, you get a quote and we agree on a day together."],
    ["We turn up as one", "Operator, posi-track and tipper arrive together and get to work."],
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
    ["Can I hire just the bobcat or just the truck?", "No. IRB TIPPERS supplies the operator, posi-track bobcat and tipper truck together. We do not offer dry hire or self-drive."],
    ["What areas do you cover?", "Our service area has not been published yet. Put your suburb in the enquiry and we will let you know whether we can reach you."],
    ["How much does it cost?", "Every job is different, so we quote once we understand the work, access and what needs to be carted away or brought in."],
    ["What should I put in my enquiry?", "What needs doing, roughly how big the area is, how the machines get in, and whether material is coming in or going out. Photos help when we talk."],
    ["Does submitting the form book a date?", "No. The form saves your enquiry so we can review it and contact you. Nothing is booked until we have spoken and agreed on it."],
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

const field = "w-full border-2 border-secondary/25 bg-card px-4 py-3 text-base outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15 user-invalid:border-destructive";
const label = "mb-2 block font-mono text-xs uppercase tracking-widest";

function Quote() {
  const m = useCreateEnquiry();
  const formRef = useRef<HTMLFormElement>(null);
  const [service, setService] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const g = (k: string) => String(f.get(k) ?? "").trim();
    const email = g("email");
    const preferredDate = g("preferredDate");
    m.mutate({
      data: {
        name: g("name"),
        phone: g("phone"),
        suburb: g("suburb"),
        service: g("service"),
        description: g("description"),
        ...(email ? { email } : {}),
        ...(preferredDate ? { preferredDate } : {}),
      },
    });
  }

  return (
    <section id="quote" className="relative overflow-hidden bg-primary py-24 text-primary-foreground md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[5fr_7fr]">
        <div className="reveal">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">Quote enquiry</p>
          <h2 className="mt-4 font-display text-5xl leading-[0.9] md:text-7xl">What are we moving?</h2>
          <p className="mt-6 max-w-md text-lg text-primary-foreground/85">Tell us about the job in your own words. Your enquiry is saved for us to review, then we get in touch to talk it through and quote.</p>
          <ul className="mt-10 space-y-3 text-primary-foreground/90">
            {["Operator, posi-track and tipper together", "No obligation to go ahead", "Submitting does not lock in a booking"].map((t) => (
              <li key={t} className="flex items-center gap-3"><Check className="h-5 w-5 text-accent" />{t}</li>
            ))}
          </ul>
        </div>

        <div className="reveal bg-background p-6 text-foreground shadow-[12px_12px_0_hsl(var(--secondary))] md:p-10">
          {m.isSuccess ? (
            <div role="status" aria-live="polite" className="py-6" data-testid="status-enquiry-success">
              <span className="grid h-14 w-14 place-items-center bg-primary text-primary-foreground"><ClipboardList /></span>
              <h3 className="mt-6 font-display text-4xl">Enquiry saved</h3>
              <p className="mt-3 text-muted-foreground">{m.data.message}</p>
              <div className="mt-8 border-2 border-dashed border-secondary p-5">
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Your reference</p>
                <p className="mt-1 font-mono text-3xl font-bold text-primary" data-testid="text-reference">{m.data.reference}</p>
              </div>
              <p className="mt-6 text-sm text-muted-foreground">Keep this reference handy. Your enquiry has been recorded for review. This is not a booking confirmation and no email has been sent.</p>
              <button onClick={() => { m.reset(); setService(""); }} className="mt-8 inline-flex items-center gap-2 border-2 border-secondary px-5 py-3 font-bold transition hover:bg-secondary hover:text-secondary-foreground" data-testid="button-new-enquiry">Send another enquiry</button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submit} className="grid gap-5 sm:grid-cols-2" aria-busy={m.isPending}>
              <div>
                <label htmlFor="name" className={label}>Name *</label>
                <input id="name" name="name" required minLength={2} maxLength={120} autoComplete="name" className={field} data-testid="input-name" />
              </div>
              <div>
                <label htmlFor="phone" className={label}>Phone *</label>
                <input id="phone" name="phone" type="tel" required minLength={8} maxLength={30} autoComplete="tel" className={field} data-testid="input-phone" />
              </div>
              <div>
                <label htmlFor="email" className={label}>Email <span className="normal-case opacity-60">(optional)</span></label>
                <input id="email" name="email" type="email" maxLength={254} autoComplete="email" className={field} data-testid="input-email" />
              </div>
              <div>
                <label htmlFor="suburb" className={label}>Job suburb *</label>
                <input id="suburb" name="suburb" required minLength={2} maxLength={150} autoComplete="address-level2" className={field} data-testid="input-suburb" />
              </div>
              <fieldset className="sm:col-span-2">
                <legend className={label}>Type of job *</legend>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((s, i) => (
                    <label key={s} className={`cursor-pointer border-2 px-3 py-2 text-sm font-semibold transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-primary/30 ${service === s ? "border-primary bg-primary text-primary-foreground" : "border-secondary/25 hover:border-secondary"}`}>
                      <input type="radio" name="service" value={s} required checked={service === s} onChange={() => setService(s)} className="sr-only" data-testid={`radio-service-${i}`} />
                      {s}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="sm:col-span-2">
                <label htmlFor="description" className={label}>Describe the job *</label>
                <textarea id="description" name="description" required minLength={10} maxLength={5000} rows={5} placeholder="What needs doing, rough size of the area, machine access, material coming in or going out..." className={field} data-testid="input-description" />
              </div>
              <div>
                <label htmlFor="preferredDate" className={label}>Preferred date <span className="normal-case opacity-60">(optional)</span></label>
                <input id="preferredDate" name="preferredDate" type="date" className={field} data-testid="input-date" />
              </div>
              <div className="flex items-end">
                <button type="submit" disabled={m.isPending} className="group inline-flex w-full items-center justify-center gap-3 bg-secondary px-6 py-4 text-lg font-bold text-secondary-foreground transition hover:bg-primary disabled:cursor-wait disabled:opacity-70" data-testid="button-submit">
                  {m.isPending ? (<><Loader2 className="h-5 w-5 animate-spin" />Sending</>) : (<>Send enquiry <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" /></>)}
                </button>
              </div>
              {m.isError && (
                <div role="alert" className="flex gap-3 border-l-4 border-destructive bg-destructive/10 p-4 text-sm sm:col-span-2" data-testid="status-enquiry-error">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-destructive" />
                  <p>Your enquiry did not go through. Please check your details and try again. Nothing has been lost from the form.</p>
                </div>
              )}
              <p className="text-xs text-muted-foreground sm:col-span-2">Fields marked * are required. We use your details only to respond to this enquiry.</p>
            </form>
          )}
        </div>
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
          <p className="mt-3 text-secondary-foreground/70">Operator, posi-track bobcat and tipper truck. Australia.</p>
        </div>
        <div className="text-sm text-secondary-foreground/70">
          <a href="#quote" className="font-bold text-accent hover:underline" data-testid="link-footer-quote">Send a quote enquiry</a>
          <p className="mt-2">&copy; {new Date().getFullYear()} IRB TIPPERS</p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  useReveal();
  return (
    <main className="grain">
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
