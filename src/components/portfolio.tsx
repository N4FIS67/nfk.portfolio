import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/profile";

const TABS = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Professional Experience" },
  { id: "training", label: "Industrial Training" },
  { id: "projects", label: "Projects" },
  { id: "design", label: "Design" },
  { id: "education", label: "Education" },
  { id: "leadership", label: "Extracurricular Activities" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const PROJECT_IDS = new Set<string>(profile.projects.map((project) => project.id));

function resolve(hash: string): { tab: TabId; anchor: string | null } {
  if (TABS.some((tab) => tab.id === hash)) return { tab: hash as TabId, anchor: null };
  if (PROJECT_IDS.has(hash)) return { tab: "projects", anchor: hash };
  if (hash === profile.design.id) return { tab: "design", anchor: hash };
  return { tab: "home", anchor: null };
}

export function Portfolio() {
  const [tab, setTab] = useState<TabId>("home");

  useEffect(() => {
    const apply = () => {
      const hash = window.location.hash.replace("#", "");
      const next = resolve(hash);
      setTab(next.tab);
      window.requestAnimationFrame(() => {
        if (next.anchor) {
          document.getElementById(next.anchor)?.scrollIntoView({ block: "start" });
        } else {
          window.scrollTo(0, 0);
        }
      });
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const open = (id: string) => {
    if (window.location.hash === `#${id}`) {
      const next = resolve(id);
      setTab(next.tab);
      return;
    }
    window.location.hash = id;
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-bg text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-navy focus:px-4 focus:py-3 focus:text-bg"
      >
        Skip to content
      </a>
      <div className="h-1 bg-navy" />
      <header className="sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-6 px-6 py-4 md:px-8">
          <button type="button" onClick={() => open("home")} className="text-left font-serif text-lg tracking-wide text-ink sm:text-xl">
            MD. NAFIS FUAD KHAN
          </button>
          <button type="button" onClick={() => open("home")} className="shrink-0 text-right font-serif text-lg tracking-wide text-ink sm:text-xl">
            PORTFOLIO
          </button>
        </div>
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <div role="tablist" aria-label="Portfolio sections" className="tab-scroll flex gap-1 overflow-x-auto">
            {TABS.map((item) => {
              const selected = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => open(item.id)}
                  className={`min-h-11 shrink-0 border-b-2 px-3 text-sm transition-colors duration-200 ${
                    selected ? "border-navy text-ink" : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main id="main" role="tabpanel" aria-labelledby={`tab-${tab}`} className="mx-auto max-w-6xl px-6 py-12 pb-24 md:px-8 md:py-16 md:pb-28">
        {tab === "home" ? <HomePanel /> : null}
        {tab === "experience" ? <RecordPanel title="Professional Experience" items={profile.experience} emphasizeOrg /> : null}
        {tab === "training" ? <RecordPanel title="Industrial Training" items={profile.training} emphasizeOrg /> : null}
        {tab === "projects" ? <ProjectsPanel /> : null}
        {tab === "design" ? <DesignPanel /> : null}
        {tab === "education" ? <EducationPanel /> : null}
        {tab === "leadership" ? <RecordPanel title="Extracurricular Activities" items={profile.leadership} emphasizeOrg /> : null}
        {tab === "skills" ? <SkillsPanel /> : null}
        {tab === "contact" ? <ContactPanel /> : null}
      </main>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed right-5 bottom-5 z-40 min-h-11 border border-line bg-bg px-4 text-sm text-ink opacity-30 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100"
      >
        Back to top
      </button>
    </div>
  );
}

function HomePanel() {
  return (
    <div>
      <div className="flex flex-col items-center text-center">
        <img
          src="/work/p1-331.jpg"
          alt="Portrait of Md. Nafis Fuad Khan"
          className="aspect-[3/4] w-56 object-cover sm:w-64"
        />
        <h1 className="mt-8 font-serif text-5xl leading-tight text-balance text-ink sm:text-6xl">{profile.name}</h1>
        <p className="mt-5 text-xl text-ink md:text-2xl">Welcome to my portfolio.</p>
        <p className="mt-6 text-2xl leading-snug font-semibold text-balance text-ink md:text-3xl">{profile.lede}</p>
        <p className="mt-6 text-lg leading-relaxed text-pretty text-ink md:text-xl">{profile.summary}</p>
      </div>
      <div className="mt-14 grid gap-12 border-t border-line pt-10 text-center md:grid-cols-2">
        <div>
          <h2 className="text-sm tracking-widest text-navy uppercase">Expertise</h2>
          <ul className="mt-4">
            {profile.expertise.map((item) => (
              <li key={item} className="border-b border-line py-3 text-base text-ink">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm tracking-widest text-navy uppercase">Interests</h2>
          <ul className="mt-4">
            {profile.interests.map((item) => (
              <li key={item} className="border-b border-line py-3 text-base text-ink">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function RecordPanel({
  title,
  items,
  emphasizeOrg = false,
}: {
  title: string;
  items: readonly {
    org: string;
    role: string;
    when: string;
    place: string;
    points: readonly string[];
  }[];
  emphasizeOrg?: boolean;
}) {
  return (
    <div>
      <SectionHeading title={title} />
      {items.map((item) => (
        <Entry key={item.org} {...item} emphasizeOrg={emphasizeOrg} />
      ))}
    </div>
  );
}

function ProjectsPanel() {
  return (
    <div>
      <SectionHeading title="Projects" />
      {profile.projects.map((project, index) => (
        <article key={project.id} id={project.id} className="scroll-mt-28 border-t border-line py-12">
          <p className="text-sm text-navy tabular-nums">{String(index + 1).padStart(2, "0")}</p>
          <div className="mt-2">
            <h3 className="font-serif text-2xl leading-snug font-bold text-balance text-ink">{project.title}</h3>
            {project.platform ? (
              <p className="mt-3 text-sm tracking-widest text-navy uppercase">{project.platform}</p>
            ) : null}
            <p className="mt-4 text-base leading-relaxed text-pretty text-ink">
              <span className="text-navy">Overview. </span>
              {project.overview}
            </p>
            {project.points.length > 0 ? (
              <>
                <p className="mt-6 text-sm tracking-widest text-navy uppercase">Contribution</p>
                <ul className="mt-3 grid gap-3">
                  {project.points.map((point) => (
                    <Point key={point} text={point} />
                  ))}
                </ul>
              </>
            ) : null}
            {project.extra ? <p className="mt-5 text-base leading-relaxed text-ink">{project.extra}</p> : null}
            {project.stats.length > 0 ? (
              <div className="mt-6 border border-line bg-paper/80">
                <p className="border-b border-line px-4 py-3 text-sm text-muted">
                  Percentage reduction compared with new pipe
                </p>
                <div className="grid grid-cols-3 border-b border-line px-4 py-2 text-sm text-navy">
                  <span>Property</span>
                  <span className="text-right">Pb100</span>
                  <span className="text-right">Cd100</span>
                </div>
                {project.stats.map((row) => (
                  <div key={row.label} className="grid grid-cols-3 border-b border-line px-4 py-3 text-sm text-ink last:border-b-0">
                    <span>{row.label}</span>
                    <span className="text-right tabular-nums">{row.lead}</span>
                    <span className="text-right tabular-nums">{row.cadmium}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
          <div className="mt-8 min-w-0">
            <Gallery images={project.images} />
          </div>
        </article>
      ))}
    </div>
  );
}

function DesignPanel() {
  return (
    <div>
      <SectionHeading title="Design" />
      <article id={profile.design.id} className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h3 className="font-serif text-2xl leading-snug font-bold text-balance text-ink">{profile.design.title}</h3>
          <p className="mt-3 text-sm tracking-widest text-navy uppercase">{profile.design.platform}</p>
          <p className="mt-4 text-base leading-relaxed text-pretty text-ink">{profile.design.overview}</p>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <Gallery images={profile.design.images} />
        </div>
      </article>
    </div>
  );
}

function EducationPanel() {
  return (
    <div>
      <SectionHeading title="Education" />
      <div className="overflow-x-auto border border-line">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="w-[62%] px-4 py-4 text-left font-serif text-2xl leading-snug font-semibold text-ink">
                Institution
              </th>
              <th scope="col" className="w-[38%] px-4 py-4 text-left font-serif text-2xl leading-snug font-semibold text-ink">
                Result
              </th>
            </tr>
          </thead>
          <tbody>
            {profile.education.map((item) => (
              <tr key={`${item.credential}-${item.when}`} className="border-b border-line align-top last:border-b-0">
                <td className="px-4 py-5">
                  <p className="font-serif text-2xl leading-snug font-semibold text-ink">{item.school}</p>
                  <p className="mt-2 text-base leading-relaxed text-ink">{item.credential}</p>
                </td>
                <td className="px-4 py-5">
                  <p className="font-serif text-2xl leading-none font-semibold text-ink tabular-nums">{item.result}</p>
                  <p className="mt-2 text-sm text-muted">{item.when}</p>
                  <p className="text-sm text-muted">{item.place}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SkillsPanel() {
  return (
    <div>
      <SectionHeading title="Skills and certification" />
      <div className="border border-line bg-paper/80 p-6 md:p-8">
        <p className="text-sm tracking-widest text-navy uppercase">Certification</p>
        <p className="mt-2 font-serif text-2xl text-ink">{profile.certification}</p>
        <p className="mt-2 text-base text-ink">{profile.certificationNote}</p>
      </div>
      <div className="mt-10 grid gap-10 md:grid-cols-3">
        {profile.skillGroups.map((group) => (
          <div key={group.label}>
            <h3 className="text-sm tracking-widest text-navy uppercase">{group.label}</h3>
            <ul className="mt-3">
              {group.items.map((item) => (
                <li key={item} className="border-b border-line py-2 text-base text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContactPanel() {
  return (
    <div>
      <SectionHeading title="Contact" />
      <p className="text-base leading-relaxed text-ink">For further information, write or call.</p>
      <ul className="mt-8 grid gap-4">
        <ContactLink href={`mailto:${profile.email}`} label="Email" value={profile.email} />
        <ContactLink href={profile.phoneHref} label="Telephone" value={profile.phone} />
        <ContactLink href={profile.linkedinHref} label="LinkedIn" value="linkedin.com/in/nafisfuadkhan" />
      </ul>
    </div>
  );
}

function Gallery({ images }: { images: readonly { src: string; alt: string }[] }) {
  const strip = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const count = images.length;
  const visible = Math.min(4, count);
  const showArrows = count > 4;

  const step = (direction: -1 | 1) => {
    setIndex((current) => (current + direction + count) % count);
  };

  useEffect(() => {
    const el = strip.current;
    if (!el || !showArrows) return;
    let pending = 0;
    const onWheel = (event: WheelEvent) => {
      const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
      const delta = horizontal ? event.deltaX : event.deltaY;
      if (delta === 0) return;
      event.preventDefault();
      pending += delta;
      if (Math.abs(pending) < 48) return;
      const direction = pending > 0 ? 1 : -1;
      pending = 0;
      setIndex((current) => (current + direction + count) % count);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [count, showArrows]);

  if (count === 0) return null;

  const shown = Array.from({ length: visible }, (_, offset) => images[(index + offset) % count]);
  const columns =
    visible <= 1 ? "grid-cols-1" : visible === 2 ? "grid-cols-2" : visible === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2 xl:grid-cols-4";

  return (
    <div className="flex items-center gap-3">
      {showArrows ? (
        <button
          type="button"
          aria-label="Previous photos"
          onClick={() => step(-1)}
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-line bg-bg text-ink hover:border-navy"
        >
          <Arrow direction="left" />
        </button>
      ) : null}
      <div ref={strip} className={`grid min-w-0 flex-1 gap-3 overscroll-x-contain ${columns}`}>
        {shown.map((image) => (
          <figure key={image.src} className="min-w-0 border border-line bg-paper">
            <img src={image.src} alt={image.alt} draggable={false} className="h-64 w-full object-contain sm:h-80" />
            <figcaption className="border-t border-line px-2 py-2 text-xs leading-snug text-ink sm:text-sm">{image.alt}</figcaption>
          </figure>
        ))}
      </div>
      {showArrows ? (
        <button
          type="button"
          aria-label="Next photos"
          onClick={() => step(1)}
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-line bg-bg text-ink hover:border-navy"
        >
          <Arrow direction="right" />
        </button>
      ) : null}
    </div>
  );
}

function SectionHeading({ title }: { title: string }) {
  return <h2 className="mb-8 font-serif text-4xl leading-tight text-ink">{title}</h2>;
}

function Entry({
  org,
  role,
  when,
  place,
  points,
  emphasizeOrg = false,
}: {
  org: string;
  role: string;
  when: string;
  place: string;
  points: readonly string[];
  emphasizeOrg?: boolean;
}) {
  return (
    <article className="border-t border-line py-8">
      <div className="grid grid-cols-2 items-baseline gap-x-8 gap-y-1">
        <h3 className={`text-base text-ink ${emphasizeOrg ? "font-bold" : ""}`}>{org}</h3>
        <p className="text-right text-base text-ink tabular-nums">{when}</p>
        <p className="text-base text-ink">{role}</p>
        <p className="text-right text-base text-ink">{place}</p>
      </div>
      <ul className="mt-4 grid gap-3">
            {points.map((point) => (
              <Point key={point} text={point} />
            ))}
          </ul>
    </article>
  );
}

function Point({ text }: { text: string }) {
  return (
    <li className="grid grid-cols-[1rem_1fr] gap-3 text-base leading-relaxed text-ink">
      <span aria-hidden="true" className="mt-2 h-px w-3 bg-navy" />
      {text}
    </li>
  );
}

function ContactLink({ href, label, value }: { href: string; label: string; value: string }) {
  return (
    <li>
      <a href={href} className="group block border border-line bg-paper/70 px-4 py-3 hover:border-navy">
        <span className="block text-sm tracking-widest text-navy uppercase">{label}</span>
        <span className="mt-1 block text-base text-ink group-hover:underline">{value}</span>
      </a>
    </li>
  );
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  const d = direction === "left" ? "M14 5 L7 12 L14 19" : "M10 5 L17 12 L10 19";
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d={d} />
    </svg>
  );
}
