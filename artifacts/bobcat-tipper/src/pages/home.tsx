import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useCreateEnquiry, useRequestUploadUrl } from "@workspace/api-client-react";
import { ArrowDown, ArrowRight, Check, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";

const PHONE = "0410 935 061";
const PHONE_LINK = "tel:+61410935061";
const EMAIL = "irbtippers@gmail.com";
const ContactDialogContext = createContext<(() => void) | null>(null);

function ContactAction({ className, children, onClick }: { className: string; children: ReactNode; onClick?: () => void }) {
  const openContactDialog = useContext(ContactDialogContext);
  if (!openContactDialog) throw new Error("Contact actions must be rendered inside the contact dialog provider.");

  return <button type="button" className={className} onClick={() => { openContactDialog(); onClick?.(); }}>{children}</button>;
}

function ContactDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={dialogRef} className="contact-dialog" onClose={onClose} aria-labelledby="contact-dialog-title">
      <button type="button" className="contact-dialog-close" aria-label="Close contact options" onClick={() => dialogRef.current?.close()}><X size={20} /></button>
      <p className="eyebrow">Get in touch</p>
      <h2 id="contact-dialog-title">Contact us</h2>
      <p className="contact-dialog-copy">Choose how you’d like to reach us.</p>
      <div className="contact-dialog-options">
        <a href={PHONE_LINK}><Phone size={18} />{PHONE}</a>
        <a href={`mailto:${EMAIL}`}><Mail size={18} />{EMAIL}</a>
      </div>
    </dialog>
  );
}

const services = [
  {
    title: "Posi-Track & Bobcat\nservice with operator",
    description: "Professional smudge bar operator with 15+ years of experience carrying out Bobcat and Posi-Track excavation, site preparation, levelling, landscaping, soil removal and general earthmoving.",
  },
  {
    title: "Tandem tipper service\nwith operator",
    description: "Professional operator with 15+ years of experience providing transport and removal for soil, dirt, gravel, rubble and other general materials, including spoil cart-away and site deliveries.",
  },
  {
    title: "1.7T excavator\nservice with operator",
    description: "Professional operator with 15+ years of experience for trenching, digging and other light excavation jobs. Share the job details and site access so we can discuss whether the 1.7T excavator is suitable.",
  },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["#home", "Home"],
    ["#services", "Services"],
    ["#about", "About"],
    ["#contact", "Contact"],
  ];
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a href="#home" className="brand" aria-label="IRB Tippers home">
          <img src="/images/irb-tippers-logo.png" alt="IRB Tippers — Posi Bobcat and excavation" />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([href, label]) => <a href={href} key={href}>{label}</a>)}
          <ContactAction className="nav-quote">Contact us <ArrowRight size={15} /></ContactAction>
        </nav>
        <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
        {links.map(([href, label]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <ContactAction className="mobile-contact" onClick={() => setMenuOpen(false)}>Contact us <ArrowRight size={16} /></ContactAction>
      </nav>}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-photo" role="img" aria-label="IRB Tippers compact loader loading a tandem tipper beside an excavator" />
      <div className="hero-shade" />
      <div className="hero-inner">
        <p className="eyebrow hero-eyebrow" data-reveal><span /> Australian operator-provided services</p>
            <h1 data-reveal>IRB TIPPERS –<br /><em>Professional</em><br />excavation &amp;<br />earthmoving</h1>
        <div className="hero-bottom" data-reveal>
          <p>Posi-Track, Bobcat, 1.7T excavator and tandem tipper services, carried out by a professional machine operator with 15+ years of experience.</p>
          <div className="hero-actions">
            <ContactAction className="button button-yellow">Contact us <ArrowRight size={18} /></ContactAction>
          </div>
        </div>
      </div>
      <a href="#services" className="scroll-cue"><span>Scroll to explore</span><ArrowDown size={17} /></a>
      <div className="hero-caption">POSI-TRACK · TANDEM TIPPER · EXCAVATOR</div>
    </section>
  );
}

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="section-head" data-reveal>
        <div>
          <p className="eyebrow">What we do</p>
          <h2>Services we offer</h2>
          <div className="services-heading-lines" aria-hidden="true"><span /><span /><span /></div>
        </div>
      </div>
      <div className="services-offered" data-reveal>
        <ul className="services-bullets">
          <li><span aria-hidden="true" />Posi-Track services</li>
          <li><span aria-hidden="true" />Bobcat smudge bar services</li>
          <li><span aria-hidden="true" />Tandem tipper services</li>
          <li><span aria-hidden="true" />1.7T excavator for trenching, digging and light jobs</li>
          <li><span aria-hidden="true" />Landscaping, including retaining walls, for residential, industrial and warehousing sites</li>
          <li><span aria-hidden="true" />Body corporate clean-ups and maintenance</li>
          <li><span aria-hidden="true" />Prepping properties for extensions</li>
          <li><span aria-hidden="true" />Concrete pathways and driveways, including preparation work from start to finish</li>
          <li><span aria-hidden="true" />Partial demolition</li>
          <li><span aria-hidden="true" />Efficient bin loading with heavy machinery</li>
          <li><span aria-hidden="true" />Machinery is fully insured, with public liability cover</li>
          <li><span aria-hidden="true" />Professional operator provided — 15+ years of experience across all services. Equipment is not supplied for self-drive.</li>
        </ul>
      </div>
      <div className="service-list">
        {services.map(({ title, description }) => (
          <article className="service-row" key={title} data-reveal>
            <div className="service-title-wrap"><h3>{title.split("\n").map((line) => <span key={line}>{line}</span>)}</h3></div>
            <p>{description}</p>
            <ContactAction className="service-link">Contact us</ContactAction>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-image" role="img" aria-label="Compact loader moving a mound of soil at a worksite" data-reveal />
      <div className="about-copy" data-reveal>
        <p className="eyebrow">A straightforward approach</p>
        <h2>Clear answers.<br /><span>Solid work.</span></h2>
        <p>IRB TIPPERS provides Posi-Track, Bobcat smudge bar, 1.7T excavator, tandem tipper and site preparation services for residential, commercial and construction projects. The services are carried out by a professional machine operator with 15+ years of experience.</p>
        <p>We focus on reliable service, clear communication and quality workmanship, with the aim of leaving customers satisfied with the work.</p>
        <p>Tell us what needs doing, where the job is and what access is like. We’ll talk through the work and the equipment that may suit.</p>
        <ContactAction className="text-link">Contact us <ArrowRight size={17} /></ContactAction>
        <div className="about-details">
          <div><span>Service area</span><strong>Servicing Melbourne, Greater Melbourne, surrounding areas</strong></div>
          <div><span>Enquiries</span><strong><a href={PHONE_LINK}>{PHONE}</a></strong></div>
        </div>
      </div>
    </section>
  );
}

function QuoteForm() {
  const createEnquiry = useCreateEnquiry();
  const requestUploadUrl = useRequestUploadUrl();
  const [successReference, setSuccessReference] = useState("");
  const [formError, setFormError] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);

  async function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const form = event.currentTarget;
    const values = new FormData(form);
    const data = {
      name: String(values.get("name") || "").trim(),
      phone: String(values.get("phone") || "").trim(),
      email: String(values.get("email") || "").trim() || undefined,
      suburb: String(values.get("suburb") || "").trim(),
      service: String(values.get("service") || "").trim(),
      description: String(values.get("description") || "").trim(),
      preferredDate: String(values.get("preferredDate") || "").trim() || undefined,
    };
    try {
      let photoPath: string | undefined;
      if (photo) {
        const upload = await requestUploadUrl.mutateAsync({
          data: { name: photo.name, size: photo.size, contentType: photo.type as "image/jpeg" | "image/png" | "image/webp" },
        });
        const uploaded = await fetch(upload.uploadURL, {
          method: "PUT",
          headers: { "Content-Type": photo.type },
          body: photo,
        });
        if (!uploaded.ok) throw new Error("Photo upload failed.");
        photoPath = upload.objectPath;
      }
      const receipt = await createEnquiry.mutateAsync({ data: { ...data, photoPath } });
      setSuccessReference(receipt.reference);
      form.reset();
      setSelectedService("");
      setPhoto(null);
    } catch {
      setFormError(`We couldn’t send your request just now. Please try again, or call us on ${PHONE}.`);
    }
  }

  return (
    <section className="quote-section" id="quote">
      <div className="quote-intro" data-reveal>
        <p className="eyebrow">Quote request</p>
        <h2>Tell us what<br />you’re <em>working on.</em></h2>
        <p>Share a few details and we’ll be in touch to talk through the job.</p>
        <div className="quote-phone"><span>Prefer to talk?</span><a href={PHONE_LINK}><Phone size={16} /> {PHONE}</a></div>
      </div>
      <form className="quote-form" onSubmit={submitEnquiry} data-reveal>
        {successReference && <div className="form-success" role="status"><Check size={20} /><div><strong>Request received.</strong><span>Reference: {successReference}. We’ll be in touch to discuss your job.</span></div><button type="button" aria-label="Dismiss success message" onClick={() => setSuccessReference("")}><X size={17} /></button></div>}
        {formError && <div className="form-error" role="alert">{formError}</div>}
        <div className="form-row">
          <label>Your name<input name="name" type="text" autoComplete="name" placeholder="Name" minLength={2} maxLength={120} required data-testid="input-name" /></label>
          <label>Phone<input name="phone" type="tel" autoComplete="tel" placeholder="0412 345 678" minLength={8} maxLength={30} required data-testid="input-phone" /></label>
        </div>
        <div className="form-row">
          <label>Email <span className="optional">Optional</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} data-testid="input-email" /></label>
          <label>Job location<input name="suburb" type="text" autoComplete="address-level2" placeholder="Suburb or site address" minLength={2} maxLength={150} required data-testid="input-location" /></label>
        </div>
        <div className="form-row">
          <label>Service required
            <span className="select-wrap"><select name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)} required data-testid="select-service">
              <option value="" disabled>Select a service</option>
              <option>Posi-Track service with operator</option>
              <option>Bobcat smudge bar service with operator</option>
              <option>1.7T excavator service with operator</option>
              <option>Tandem tipper service with operator</option>
              <option>Site preparation</option>
              <option>Not sure — let’s discuss</option>
            </select><ChevronDown size={16} /></span>
          </label>
          <label>Preferred date <span className="optional">Optional</span><input name="preferredDate" type="date" data-testid="input-preferred-date" /></label>
        </div>
        <label>Tell us about the job<textarea name="description" placeholder="What needs doing? Include access details or materials to move if you know them." minLength={10} maxLength={5000} rows={4} required data-testid="input-description" /></label>
        <label className="upload-field">Add a photo <span className="optional">Optional · JPG, PNG or WebP · up to 8 MB</span><input name="photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => {
          const file = event.target.files?.[0] ?? null;
          if (file && (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 8 * 1024 * 1024)) {
            setFormError("Choose a JPG, PNG or WebP photo under 8 MB.");
            event.target.value = "";
            setPhoto(null);
            return;
          }
          setFormError("");
          setPhoto(file);
        }} data-testid="input-photo-upload" /><span className="upload-hint">{photo ? `Selected: ${photo.name}` : "Optional site photo to help us understand the job."}</span></label>
        <div className="form-submit-row"><p>We’ll only use these details to respond to your enquiry.</p><button className="button button-blue" type="submit" disabled={createEnquiry.isPending || requestUploadUrl.isPending} data-testid="button-submit-enquiry">{createEnquiry.isPending || requestUploadUrl.isPending ? "Sending request…" : "Submit enquiry"} <ArrowRight size={17} /></button></div>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-main">
        <div><a className="footer-brand" href="#home" aria-label="IRB Tippers home"><img src="/images/irb-tippers-logo.png" alt="IRB Tippers — Posi Bobcat and excavation" /></a><p>Professional excavation &amp; earthmoving.</p></div>
        <div className="footer-contact"><span>Get in touch</span><a href={PHONE_LINK}>{PHONE}</a><a className="footer-email" href={`mailto:${EMAIL}`}>{EMAIL}</a><span>Service area <strong>Servicing Melbourne, Greater Melbourne, surrounding areas</strong></span></div>
        <ContactAction className="footer-cta">Contact us <ArrowRight size={18} /></ContactAction>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} IRB TIPPERS</span><a href="#home">Back to top ↑</a></div>
    </footer>
  );
}

export default function Home() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!elements.length) return;

    document.documentElement.classList.add("motion-ready");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return () => document.documentElement.classList.remove("motion-ready");
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -48px 0px" });

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return (
    <ContactDialogContext.Provider value={openContact}>
      <main><Header /><Hero /><Services /><About /><QuoteForm /><Footer /><ContactDialog open={contactOpen} onClose={closeContact} /></main>
    </ContactDialogContext.Provider>
  );
}
