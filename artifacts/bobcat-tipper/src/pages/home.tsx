import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, Mail, Menu, Phone, X } from "lucide-react";

const PHONE = "0410 935 061";
const PHONE_LINK = "tel:+61410935061";
const EMAIL = "irbtippers@gmail.com";
const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`;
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
          <img src={assetUrl("images/irb-tippers-logo.png")} alt="IRB Tippers — Posi Bobcat and excavation" />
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

const heroPhotos = [
  {
    src: "images/irb-tippers-hero.webp",
    description: "IRB Tippers compact loader loading a tandem tipper beside an excavator",
  },
  {
    src: "images/irb-tippers-site-prep.webp",
    description: "IRB Tippers machinery installing a large drainage pipe on site",
  },
];

function Hero() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [isPhotoFading, setIsPhotoFading] = useState(false);
  const [photosReady, setPhotosReady] = useState(false);
  const nextPhotoIndex = (activePhotoIndex + 1) % heroPhotos.length;

  useEffect(() => {
    let cancelled = false;
    const photoLoads = heroPhotos.map((photo) => {
      const image = new Image();
      image.src = assetUrl(photo.src);
      return image.decode();
    });

    void Promise.all(photoLoads)
      .then(() => {
        if (!cancelled) setPhotosReady(true);
      })
      .catch((error: unknown) => {
        console.error("Could not preload homepage hero photos.", error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!photosReady || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timeoutId = window.setTimeout(() => setIsPhotoFading(true), 9000);

    return () => window.clearTimeout(timeoutId);
  }, [photosReady]);

  return (
    <section className="hero" id="home">
      <div className="hero-photo-stack" aria-hidden="true">
        <img
          key={`base-${activePhotoIndex}`}
          className="hero-photo hero-photo-base"
          src={assetUrl(heroPhotos[activePhotoIndex].src)}
          alt=""
          loading="eager"
          decoding="async"
          draggable={false}
          data-testid="img-hero-photo-base"
        />
        <img
          key={`overlay-${activePhotoIndex}`}
          className={`hero-photo hero-photo-overlay${isPhotoFading ? " hero-photo-overlay-visible" : ""}`}
          src={assetUrl(heroPhotos[nextPhotoIndex].src)}
          alt=""
          loading="eager"
          decoding="async"
          draggable={false}
          onTransitionEnd={(event) => {
            if (event.propertyName !== "opacity" || !isPhotoFading) return;
            setActivePhotoIndex(nextPhotoIndex);
            setIsPhotoFading(false);
          }}
          data-testid="img-hero-photo-next"
        />
      </div>
      <div className="hero-shade" />
      <div className="hero-inner">
        <p className="eyebrow hero-eyebrow"><span /> Australian operator-provided services</p>
        <h1>IRB TIPPERS –<br /><em>Professional</em><br />excavation &amp;<br />earthmoving</h1>
        <div className="hero-bottom">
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
      <div className="section-head">
        <div>
          <p className="eyebrow">What we do</p>
          <h2>Services we offer</h2>
          <div className="services-heading-lines" aria-hidden="true"><span /><span /><span /></div>
        </div>
      </div>
      <div className="services-offered">
        <ul className="services-bullets">
          <li><span aria-hidden="true" />Posi-Track services</li>
          <li><span aria-hidden="true" />Bobcat smudge bar services</li>
          <li><span aria-hidden="true" />Tandem tipper services</li>
          <li><span aria-hidden="true" />1.7T excavator for trenching, digging and light jobs</li>
          <li><span aria-hidden="true" />Landscaping for residential, industrial and warehousing sites</li>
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
          <article className="service-row" key={title}>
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
      <div className="about-image" style={{ backgroundImage: `url("${assetUrl("images/irb-tippers-about.jpg")}")` }} role="img" aria-label="Compact loader moving a mound of soil at a worksite" />
      <div className="about-copy">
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

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-main">
        <div><a className="footer-brand" href="#home" aria-label="IRB Tippers home"><img src={assetUrl("images/irb-tippers-logo.png")} alt="IRB Tippers — Posi Bobcat and excavation" /></a><p>Professional excavation &amp; earthmoving.</p></div>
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

  return (
    <ContactDialogContext.Provider value={openContact}>
      <main><Header /><Hero /><Services /><About /><Footer /><ContactDialog open={contactOpen} onClose={closeContact} /></main>
    </ContactDialogContext.Provider>
  );
}
