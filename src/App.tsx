import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Badge } from "@astryxdesign/core/Badge";
import { Button } from "@astryxdesign/core/Button";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack } from "@astryxdesign/core/HStack";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import {
  awards,
  education,
  experience,
  focus,
  highlights,
  now,
  nowUpdated,
  series,
  profile,
  projects,
  publications,
  skills,
} from "./content";
import { palettes } from "./theme";
import { ModeContext } from "./main";
import { details } from "./details";
import type { Job, Project } from "./content";
import { posts, formatDate } from "./posts";
import type { Post } from "./posts";

const nav = [
  ["Work", "#projects"],
  ["Writing", "#writing"],
  ["Publications", "#publications"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

function Nav() {
  const { mode, toggle } = useContext(ModeContext);
  const [open, setOpen] = useState(false);
  return (
    <HStack as="header" className="nav" paddingInline={6} paddingBlock={3} vAlign="center" gap={4}>
      <a href="#top" className="brand-link">
        <VStack gap={0}>
          <Text weight="bold" className="brand">
            Urvish Trivedi, PhD
          </Text>
          <Text type="supporting" color="secondary" className="brand-sub">
            {profile.title}
          </Text>
        </VStack>
      </a>
      <HStack as="nav" gap={6} vAlign="center" className={open ? "nav-links open" : "nav-links"}>
        {nav.map(([label, href]) => (
          <Link key={href} href={href} color="secondary" weight="medium" onClick={() => setOpen(false)}>
            {label}
          </Link>
        ))}
      </HStack>
      <HStack className="nav-end" gap={3} vAlign="center">
        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
        <button
          type="button"
          className="mode-switch"
          role="switch"
          aria-checked={mode === "dark"}
          aria-label="Dark mode"
          title={mode === "light" ? "Switch to dark mode" : "Switch to light mode"}
          onClick={toggle}
        >
          <span className="mode-knob" aria-hidden="true">
            {mode === "light" ? (
              <svg viewBox="0 0 24 24" width="14" height="14"><circle cx="12" cy="12" r="4.2" fill="currentColor" /><g stroke="currentColor" strokeWidth="2" strokeLinecap="round">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (<line key={a} x1="12" y1="2.5" x2="12" y2="4.5" transform={`rotate(${a} 12 12)`} />))}</g></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="14" height="14"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="currentColor" /></svg>
            )}
          </span>
        </button>
      </HStack>
    </HStack>
  );
}

/** The Hairline humanoid, served as its own page and framed here on the butter panel. */
function ArmFigure() {
  const { mode } = useContext(ModeContext);
  const palette = palettes[mode];
  const lines = mode === "light" ? ["#8d826a", "#bfb294", "#e2d5ad"] : ["#8f8670", "#5d5644", "#3d3727"];
  const ref = useRef<HTMLIFrameElement>(null);
  const onLoad = useCallback(() => {
    const doc = ref.current?.contentDocument;
    if (!doc) return;
    const label = doc.querySelector('label[for="intensity"]');
    if (label) label.textContent = "arm length";
    const style = doc.createElement("style");
    style.textContent = `:root{--ground:${palette.butter} !important;--ink:${palette.ink} !important;--muted:${palette.ink2} !important;--line:transparent !important;
        --hairline-plate:${palette.butter};--hairline-hi:${palette.ink};--hairline-edge:${lines[0]};--hairline-mid:${lines[1]};--hairline-lo:${lines[2]}}
      body{background:transparent;padding:0;min-height:0;display:block;font-family:Figtree,system-ui,sans-serif}
      main{max-width:none}
      .plate{border:0}
      #theme,#rules,#means,.controls>span.label{display:none}
      .controls{margin-top:4px}`;
    doc.head.append(style);
    const main = doc.querySelector("main")!;
    const fit = () => {
      if (ref.current)
        ref.current.style.height = main.getBoundingClientRect().height + "px";
    };
    fit();
    new ResizeObserver(fit).observe(main);
  }, [palette, lines]);
  return (
    <VStack className="figure-panel" gap={2} padding={4}>
      <iframe
        key={mode}
        ref={ref}
        onLoad={onLoad}
        src={`${import.meta.env.BASE_URL}figure/humanoid.html?theme=${mode}&play=1`}
        title="Interactive humanoid robot: point at a block to pick it up, then rest the pointer where it should go"
        className="arm-frame"
      />
      <Text type="supporting" color="secondary" justify="center">
        Point at a block and the robot picks it up. Move, then hold still, and
        it sets the block down there, even on top of another block.
      </Text>
    </VStack>
  );
}

function Hero() {
  return (
    <Grid columns={{ minWidth: 340, max: 2 }} gap={10} align="center">
      <VStack gap={5}>
        <Heading level={1} type="display-1" textWrap="balance">
          <mark className="hl">Robots</mark> that learn.<br />
          <mark className="hl">AI</mark> that moves.
        </Heading>
        <Text
          type="large"
          color="secondary"
          as="p"
          display="block"
          textWrap="pretty"
        >
          {profile.summary}
        </Text>
        <HStack gap={3} wrap="wrap" vAlign="center">
          <Button
            variant="primary"
            size="lg"
            label="See my work"
            href="#projects"
          />
          <Button size="lg" label="Get in touch" href="#contact" />
        </HStack>
        <HStack gap={4} wrap="wrap">
          <Link href={profile.links.scholar} isExternalLink weight="medium">
            Google Scholar
          </Link>
          <Link href={profile.links.linkedin} isExternalLink weight="medium">
            LinkedIn
          </Link>
          <Link href={profile.links.github} isExternalLink weight="medium">
            GitHub
          </Link>
        </HStack>
      </VStack>
      <ArmFigure />
    </Grid>
  );
}

function Highlights() {
  return (
    <Grid columns={{ minWidth: 200, max: 4 }} gap={0} className="stats">
      {highlights.map((h) => (
        <VStack key={h.label} gap={1} padding={5} className="stat">
          <Text size="3xl" weight="bold" className="stat-num">
            {h.value}
          </Text>
          <Text color="secondary">{h.label}</Text>
        </VStack>
      ))}
    </Grid>
  );
}

function SectionHead({
  id,
  title,
  intro,
}: {
  id: string;
  title: string;
  intro?: React.ReactNode;
}) {
  return (
    <VStack gap={2} maxWidth={720}>
      <Heading level={2} id={id} type="display-3">
        {title}
      </Heading>
      {intro && (
        <Text type="large" color="secondary" as="p" display="block">
          {intro}
        </Text>
      )}
    </VStack>
  );
}

function Now() {
  return (
    <VStack gap={5}>
      <HStack gap={3} vAlign="center" wrap="wrap">
        <Heading level={2} id="now" type="display-3">
          Now
        </Heading>
        <Text type="supporting" color="secondary" className="mono">
          updated {nowUpdated}
        </Text>
      </HStack>
      <Grid columns={{ minWidth: 280, max: 3 }} gap={4}>
        {now.map((n) => {
          const body = (
            <VStack gap={2} padding={5} className="card now-card" height="100%">
              <HStack gap={2} vAlign="center">
                <span className={n.status === "In progress" ? "pulse" : "dot"} />
                <Text type="supporting" weight="semibold" className="mono">
                  {n.status}
                </Text>
              </HStack>
              <Heading level={3}>{n.title}</Heading>
              <Text color="secondary" as="p" display="block" textWrap="pretty">
                {n.text}
              </Text>
            </VStack>
          );
          return n.href ? (
            <a key={n.title} href={n.href} className="card-link">
              {body}
            </a>
          ) : (
            <div key={n.title}>{body}</div>
          );
        })}
      </Grid>
    </VStack>
  );
}

function PostCard({ p }: { p: Post }) {
  return (
    <a href={`#writing-${p.slug}`} className="card-link">
      <VStack gap={3} padding={6} className="card" height="100%">
        <Text type="supporting" color="secondary" weight="medium">
          {formatDate(p.date)} · {p.minutes} min read
        </Text>
        <Heading level={3}>{p.title}</Heading>
        <Text color="secondary" as="p" display="block" textWrap="pretty">
          {p.summary}
        </Text>
        <Text weight="semibold" className="more">
          Read →
        </Text>
      </VStack>
    </a>
  );
}

function Writing() {
  const inSeries = posts.filter((p) => p.series === series.slug);
  return (
    <VStack gap={6}>
      <SectionHead
        id="writing"
        title="Write-ups"
        intro="Longer pieces on what I am learning and building in AI and robotics, written in public."
      />
      <div className="series">
        <Grid columns={{ minWidth: 300, max: 2 }} gap={6}>
          <VStack gap={3}>
            <HStack gap={2} vAlign="center">
              <Badge label="Series" />
              {inSeries.length === 0 && <Badge label="Coming soon" variant="warning" />}
            </HStack>
            <Heading level={3} type="display-3">
              {series.title}
            </Heading>
            <Text type="large" weight="semibold" as="p" display="block">
              {series.tagline}
            </Text>
            <Text color="secondary" as="p" display="block" textWrap="pretty">
              {series.text}
            </Text>
          </VStack>
          <VStack gap={2}>
            <Text type="supporting" color="secondary" weight="semibold" className="mono">
              {inSeries.length ? "IN THIS SERIES" : "PLANNED PARTS"}
            </Text>
            <ol className="series-list">
              {inSeries.length
                ? inSeries
                    .slice()
                    .reverse()
                    .map((p) => (
                      <li key={p.slug}>
                        <a href={`#writing-${p.slug}`}>{p.title}</a>
                      </li>
                    ))
                : series.planned.map((t) => <li key={t}>{t}</li>)}
            </ol>
          </VStack>
        </Grid>
      </div>
      {posts.length > 0 && (
        <Grid columns={{ minWidth: 320, max: 3 }} gap={5}>
          {posts.map((p) => (
            <PostCard key={p.slug} p={p} />
          ))}
        </Grid>
      )}
    </VStack>
  );
}

function PostPage({ p }: { p: Post }) {
  return (
    <VStack gap={6} maxWidth={760} className="detail">
      <Link href="#writing" color="secondary" weight="medium">
        ← All write-ups
      </Link>
      <VStack gap={3}>
        <Text type="supporting" color="secondary" weight="medium">
          {formatDate(p.date)} · {p.minutes} min read
          {p.series === series.slug ? ` · ${series.title}` : ""}
        </Text>
        <Heading level={1} type="display-2" textWrap="balance">
          {p.title}
        </Heading>
        {p.tags.length > 0 && (
          <HStack gap={2} wrap="wrap">
            {p.tags.map((t) => (
              <Badge key={t} label={t} />
            ))}
          </HStack>
        )}
      </VStack>
      <div className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />
    </VStack>
  );
}

function Projects() {
  return (
    <VStack gap={6}>
      <SectionHead
        id="projects"
        title="Selected work"
        intro="Robotics and AI, from learning humanlike motion in the lab to AI-assisted inspection on real job sites."
      />
      <HStack gap={2} wrap="wrap">
        {focus.map((f) => (
          <Badge key={f} label={f} />
        ))}
      </HStack>
      <Grid columns={{ minWidth: 320, max: 3 }} gap={5}>
        {projects.map((p) => (
          <a key={p.title} href={`#work-${p.slug}`} className="card-link">
            <VStack gap={3} padding={6} className="card" height="100%">
              <Text type="supporting" color="secondary" weight="medium">
                {p.where} · {p.years}
              </Text>
              <Heading level={3}>{p.title}</Heading>
              <Text color="secondary" as="p" display="block" textWrap="pretty">
                {p.text}
              </Text>
              <VStack gap={3} className="card-foot">
                <Text type="supporting" color="secondary">
                  {p.tags.join("  ·  ")}
                </Text>
                <Text weight="semibold" className="more">
                  Read more →
                </Text>
              </VStack>
            </VStack>
          </a>
        ))}
      </Grid>
    </VStack>
  );
}

function Publications() {
  return (
    <VStack gap={6}>
      <SectionHead
        id="publications"
        title="Publications"
        intro={
          <>
            Peer-reviewed papers, a book chapter and an open dataset. The
            current list with citations is on{" "}
            <Link href={profile.links.scholar} isExternalLink>
              Google Scholar
            </Link>
            .
          </>
        }
      />
      {publications.map((g) => (
        <VStack key={g.group} gap={1}>
          <Text
            type="label"
            color="secondary"
            weight="semibold"
            className="group-label"
          >
            {g.group}
          </Text>
          {g.items.map((p) => (
            <Grid key={p.title} columns={1} className="pub">
              <HStack gap={5} vAlign="start" className="pub-row">
                <Text type="code" color="secondary" className="pub-year">
                  {p.year}
                </Text>
                <VStack gap={1}>
                  {p.href ? (
                    <Link
                      href={p.href}
                      isExternalLink
                      color="primary"
                      weight="semibold"
                      isStandalone
                    >
                      {p.title}
                    </Link>
                  ) : (
                    <Text weight="semibold">{p.title}</Text>
                  )}
                  <Text type="supporting" color="secondary">
                    {p.authors}
                  </Text>
                  <HStack gap={2} vAlign="center" wrap="wrap">
                    <Text type="supporting" color="secondary">
                      <em>{p.venue}</em>
                    </Text>
                    {p.note && <Badge label={p.note} variant="yellow" />}
                  </HStack>
                </VStack>
              </HStack>
            </Grid>
          ))}
        </VStack>
      ))}
    </VStack>
  );
}

function JobRow({ job }: { job: Job }) {
  const [open, setOpen] = useState(false);
  const all = job.groups.flatMap((g) => g.points);
  const preview = all.slice(0, 2);
  const more = all.length - preview.length;
  return (
    <HStack gap={6} vAlign="start" className="job">
      <Text type="code" color="secondary" className="job-years">
        {job.years}
      </Text>
      <VStack gap={2}>
        <VStack gap={0.5}>
          <Heading level={3}>{job.role}</Heading>
          <Text weight="medium">{job.org}</Text>
        </VStack>
        <Text color="secondary" as="p" display="block" textWrap="pretty">
          {job.summary}
        </Text>
        {open ? (
          job.groups.map((g, i) => (
            <VStack key={i} gap={1}>
              {g.title && <Text weight="semibold">{g.title}</Text>}
              <ul className="points">
                {g.points.map((pt) => (
                  <li key={pt}>
                    <Text color="secondary">{pt}</Text>
                  </li>
                ))}
              </ul>
            </VStack>
          ))
        ) : (
          <ul className="points">
            {preview.map((pt) => (
              <li key={pt}>
                <Text color="secondary">{pt}</Text>
              </li>
            ))}
          </ul>
        )}
        {more > 0 && (
          <HStack>
            <Button
              variant="ghost"
              size="sm"
              label={open ? "Show less ↑" : `Read more (${more} more) ↓`}
              onClick={() => setOpen(!open)}
            />
          </HStack>
        )}
      </VStack>
    </HStack>
  );
}

function Experience() {
  return (
    <VStack gap={6}>
      <SectionHead id="experience" title="Experience" />
      <VStack gap={0}>
        {experience.map((e) => (
          <JobRow key={e.role} job={e} />
        ))}
      </VStack>
      <Grid columns={{ minWidth: 300, max: 2 }} gap={10}>
        <VStack gap={3}>
          <Heading level={3}>Education</Heading>
          {education.map((e) => (
            <HStack
              key={e.degree}
              gap={4}
              hAlign="between"
              vAlign="start"
              className="row"
            >
              <VStack gap={0.5}>
                <Text weight="semibold">{e.degree}</Text>
                <Text type="supporting" color="secondary">
                  {e.school}
                </Text>
              </VStack>
              <Text type="code" color="secondary">
                {e.year}
              </Text>
            </HStack>
          ))}
        </VStack>
        <VStack gap={3}>
          <Heading level={3}>Awards</Heading>
          {awards.map((a, i) => (
            <HStack
              key={i}
              gap={4}
              hAlign="between"
              vAlign="start"
              className="row"
            >
              <Text weight="semibold">{a.name}</Text>
              <Text type="code" color="secondary">
                {a.year}
              </Text>
            </HStack>
          ))}
        </VStack>
      </Grid>
      <VStack gap={3}>
        <Heading level={3}>Toolbox</Heading>
        <Grid columns={{ minWidth: 220, max: 4 }} gap={6}>
          {skills.map((s) => (
            <VStack key={s.group} gap={1}>
              <Text weight="semibold">{s.group}</Text>
              <Text color="secondary" as="p" display="block">
                {s.items.join(", ")}
              </Text>
            </VStack>
          ))}
        </Grid>
      </VStack>
    </VStack>
  );
}

function Contact() {
  return (
    <VStack gap={4} padding={10} className="contact" hAlign="start">
      <Heading level={2} id="contact" type="display-3">
        Let's build robots that think.
      </Heading>
      <Text type="large" as="p" display="block" textWrap="pretty">
        I'm open to research collaborations and roles in robotics, robot
        learning and applied AI.
      </Text>
      <HStack gap={3} wrap="wrap" vAlign="center">
        <Button
          variant="primary"
          size="lg"
          label="Email me"
          href={`mailto:${profile.email}`}
        />
        <Text weight="medium">{profile.email}</Text>
      </HStack>
      <HStack gap={4} wrap="wrap">
        <Link
          href={profile.links.linkedin}
          isExternalLink
          weight="semibold"
          color="primary"
        >
          LinkedIn
        </Link>
        <Link
          href={profile.links.scholar}
          isExternalLink
          weight="semibold"
          color="primary"
        >
          Google Scholar
        </Link>
        <Link
          href={profile.links.github}
          isExternalLink
          weight="semibold"
          color="primary"
        >
          GitHub
        </Link>
      </HStack>
    </VStack>
  );
}

function ProjectPage({ p }: { p: Project }) {
  const d = details[p.slug];
  const i = projects.indexOf(p);
  const next = projects[(i + 1) % projects.length];
  return (
    <VStack gap={8} maxWidth={860} className="detail">
      <Link href="#projects" color="secondary" weight="medium">
        ← All work
      </Link>
      <VStack gap={3}>
        <Text type="supporting" color="secondary" weight="medium">
          {p.where}
        </Text>
        <Heading level={1} type="display-2" textWrap="balance">
          {p.title}
        </Heading>
        <Text
          type="large"
          color="secondary"
          as="p"
          display="block"
          textWrap="pretty"
        >
          {p.text}
        </Text>
      </VStack>
      <Grid columns={{ minWidth: 220, max: 3 }} gap={5} className="meta">
        <VStack gap={1}>
          <Text type="label" color="secondary">
            When
          </Text>
          <Text weight="medium">{d.when}</Text>
        </VStack>
        <VStack gap={1}>
          <Text type="label" color="secondary">
            Role
          </Text>
          <Text weight="medium">{d.role}</Text>
        </VStack>
        <VStack gap={1}>
          <Text type="label" color="secondary">
            Stack
          </Text>
          <HStack gap={1} wrap="wrap">
            {d.stack.map((t) => (
              <Badge key={t} label={t} />
            ))}
          </HStack>
        </VStack>
      </Grid>
      <VStack gap={3} padding={6} className="flow-panel">
        <Text type="label" weight="semibold">
          {d.flowTitle}
        </Text>
        <Grid columns={{ minWidth: 140, max: d.flow.length }} gap={3}>
          {d.flow.map((f, k) => (
            <VStack key={f.name} gap={1} padding={4} className="flow-step">
              <Text type="code" color="secondary">
                {String(k + 1).padStart(2, "0")}
              </Text>
              <Text weight="semibold">{f.name}</Text>
              <Text type="supporting" color="secondary">
                {f.text}
              </Text>
            </VStack>
          ))}
        </Grid>
      </VStack>
      <VStack gap={3}>
        <Heading level={2}>The problem</Heading>
        {d.problem.map((t) => (
          <Text
            key={t}
            type="large"
            color="secondary"
            as="p"
            display="block"
            textWrap="pretty"
          >
            {t}
          </Text>
        ))}
      </VStack>
      <VStack gap={3}>
        <Heading level={2}>What I built</Heading>
        {d.built.map((b) => (
          <Text
            key={b.lead}
            type="large"
            color="secondary"
            as="p"
            display="block"
            textWrap="pretty"
          >
            <Text type="large" weight="semibold" color="primary">
              {b.lead}
            </Text>{" "}
            {b.text}
          </Text>
        ))}
      </VStack>
      <VStack gap={3}>
        <Heading level={2}>Why it matters</Heading>
        {d.why.map((t) => (
          <Text
            key={t}
            type="large"
            color="secondary"
            as="p"
            display="block"
            textWrap="pretty"
          >
            {t}
          </Text>
        ))}
      </VStack>
      {p.link && (
        <HStack>
          <Button
            label={`Read it: ${p.link.label} ↗`}
            href={p.link.href}
            target="_blank"
            rel="noopener noreferrer"
          />
        </HStack>
      )}
      <a href={`#work-${next.slug}`} className="card-link">
        <VStack gap={1} padding={6} className="card">
          <Text type="label" color="secondary">
            Next
          </Text>
          <Heading level={3}>{next.title} →</Heading>
        </VStack>
      </a>
    </VStack>
  );
}

function useHash() {
  const [hash, setHash] = useState(() => location.hash);
  useEffect(() => {
    const on = () => setHash(location.hash);
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHash();
  const project = projects.find((p) => hash === `#work-${p.slug}`);
  const post = posts.find((p) => hash === `#writing-${p.slug}`);
  useEffect(() => {
    if (project || post) scrollTo({ top: 0 });
    else if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, project, post]);
  if (project || post)
    return (
      <VStack id="top">
        <Nav />
        <VStack
          as="main"
          gap={10}
          paddingInline={6}
          paddingBlock={10}
          maxWidth={1200}
          className="page"
        >
          {project ? <ProjectPage p={project} /> : <PostPage p={post!} />}
        </VStack>
      </VStack>
    );
  return (
    <VStack id="top">
      <Nav />
      <VStack
        as="main"
        gap={10}
        paddingInline={6}
        paddingBlock={10}
        maxWidth={1200}
        className="page"
      >
        <Hero />
        <Highlights />
        <Now />
        <Projects />
        <Writing />
        <Publications />
        <Experience />
        <Contact />
        <Text type="supporting" color="secondary" justify="center">
          © {new Date().getFullYear()} {profile.name}
        </Text>
      </VStack>
    </VStack>
  );
}
