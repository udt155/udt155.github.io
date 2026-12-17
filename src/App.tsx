import {useCallback, useRef} from 'react';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/VStack';
import {awards, education, experience, focus, highlights, profile, projects, publications, skills} from './content';
import {palette} from './theme';

const nav = [
  ['Work', '#projects'],
  ['Publications', '#publications'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
];

function Nav() {
  return (
    <HStack as="header" className="nav" paddingInline={6} paddingBlock={3} hAlign="between" vAlign="center" gap={4}>
      <Link href="#top" color="primary" weight="bold" className="brand">
        Urvish Trivedi
      </Link>
      <HStack as="nav" gap={5} vAlign="center" className="nav-links">
        {nav.map(([label, href]) => (
          <Link key={href} href={href} color="secondary" weight="medium">
            {label}
          </Link>
        ))}
      </HStack>
    </HStack>
  );
}

/** The Hairline humanoid, served as its own page and framed here on the butter panel. */
function ArmFigure() {
  const ref = useRef<HTMLIFrameElement>(null);
  const onLoad = useCallback(() => {
    const doc = ref.current?.contentDocument;
    if (!doc) return;
    const label = doc.querySelector('label[for="intensity"]');
    if (label) label.textContent = 'arm length';
    const style = doc.createElement('style');
    style.textContent = `:root{--ground:${palette.butter} !important;--ink:${palette.ink} !important;--muted:${palette.ink2} !important;--line:transparent !important;
        --hairline-plate:${palette.butter};--hairline-hi:${palette.ink};--hairline-edge:#8d826a;--hairline-mid:#bfb294;--hairline-lo:#e2d5ad}
      body{background:transparent;padding:0;min-height:0;display:block;font-family:Figtree,system-ui,sans-serif}
      main{max-width:none}
      .plate{border:0}
      #theme,#rules,#means,.controls>span.label{display:none}
      .controls{margin-top:4px}`;
    doc.head.append(style);
    const main = doc.querySelector('main')!;
    const fit = () => {
      if (ref.current) ref.current.style.height = main.getBoundingClientRect().height + 'px';
    };
    fit();
    new ResizeObserver(fit).observe(main);
  }, []);
  return (
    <VStack className="figure-panel" gap={2} padding={4}>
      <iframe
        ref={ref}
        onLoad={onLoad}
        src={`${import.meta.env.BASE_URL}figure/humanoid.html?theme=light&play=1`}
        title="Interactive humanoid robot: point at a block to pick it up, then rest the pointer where it should go"
        className="arm-frame"
      />
      <Text type="supporting" color="secondary" justify="center">
        Point at a block and the robot picks it up. Move, then hold still, and it sets the block down there, even on top of another block.
      </Text>
    </VStack>
  );
}

function Hero() {
  return (
    <Grid columns={{minWidth: 340, max: 2}} gap={10} align="center">
      <VStack gap={5}>
        <HStack gap={2} vAlign="center">
          <Badge label="PhD, Robotics" variant="yellow" />
          <Text type="supporting" color="secondary">
            {profile.location}
          </Text>
        </HStack>
        <Heading level={1} type="display-1" textWrap="balance">
          Robots and data systems for the <mark className="hl">physical world</mark>.
        </Heading>
        <Text type="large" color="secondary" as="p" display="block" textWrap="pretty">
          {profile.summary}
        </Text>
        <HStack gap={3} wrap="wrap" vAlign="center">
          <Button variant="primary" size="lg" label="See my work" href="#projects" />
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
    <Grid columns={{minWidth: 200, max: 4}} gap={0} className="stats">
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

function SectionHead({id, title, intro}: {id: string; title: string; intro?: React.ReactNode}) {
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

function Projects() {
  return (
    <VStack gap={6}>
      <SectionHead
        id="projects"
        title="Selected work"
        intro="From human-inspired arm motion in the lab to inspection robots in the field."
      />
      <HStack gap={2} wrap="wrap">
        {focus.map((f) => (
          <Badge key={f} label={f} />
        ))}
      </HStack>
      <Grid columns={{minWidth: 320, max: 3}} gap={5}>
        {projects.map((p) => (
          <VStack key={p.title} gap={3} padding={6} className="card">
            <Text type="supporting" color="secondary" weight="medium">
              {p.where} · {p.years}
            </Text>
            <Heading level={3}>{p.title}</Heading>
            <Text color="secondary" as="p" display="block" textWrap="pretty">
              {p.text}
            </Text>
            <VStack gap={3} className="card-foot">
              <Text type="supporting" color="secondary">
                {p.tags.join('  ·  ')}
              </Text>
              {p.link && (
                <Link href={p.link.href} isExternalLink weight="semibold">
                  {p.link.label}
                </Link>
              )}
            </VStack>
          </VStack>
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
            Peer-reviewed papers, a book chapter and an open dataset. The current list with citations is on{' '}
            <Link href={profile.links.scholar} isExternalLink>
              Google Scholar
            </Link>
            .
          </>
        }
      />
      {publications.map((g) => (
        <VStack key={g.group} gap={1}>
          <Text type="label" color="secondary" weight="semibold" className="group-label">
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
                    <Link href={p.href} isExternalLink color="primary" weight="semibold" isStandalone>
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

function Experience() {
  return (
    <VStack gap={6}>
      <SectionHead id="experience" title="Experience" />
      <VStack gap={0}>
        {experience.map((e) => (
          <HStack key={e.role} gap={6} vAlign="start" className="job">
            <Text type="code" color="secondary" className="job-years">
              {e.years}
            </Text>
            <VStack gap={1}>
              <Heading level={3}>{e.role}</Heading>
              <Text weight="medium">{e.org}</Text>
              <Text color="secondary" as="p" display="block" textWrap="pretty">
                {e.text}
              </Text>
            </VStack>
          </HStack>
        ))}
      </VStack>
      <Grid columns={{minWidth: 300, max: 2}} gap={10}>
        <VStack gap={3}>
          <Heading level={3}>Education</Heading>
          {education.map((e) => (
            <HStack key={e.degree} gap={4} hAlign="between" vAlign="start" className="row">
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
            <HStack key={i} gap={4} hAlign="between" vAlign="start" className="row">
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
        <Grid columns={{minWidth: 220, max: 4}} gap={6}>
          {skills.map((s) => (
            <VStack key={s.group} gap={1}>
              <Text weight="semibold">{s.group}</Text>
              <Text color="secondary" as="p" display="block">
                {s.items.join(', ')}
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
        Let's build something that moves.
      </Heading>
      <Text type="large" as="p" display="block" textWrap="pretty">
        I'm open to research collaborations and roles in robotics, physical AI and field inspection.
      </Text>
      <HStack gap={3} wrap="wrap" vAlign="center">
        <Button variant="primary" size="lg" label="Email me" href={`mailto:${profile.email}`} />
        <Text weight="medium">{profile.email}</Text>
      </HStack>
      <HStack gap={4} wrap="wrap">
        <Link href={profile.links.linkedin} isExternalLink weight="semibold" color="primary">
          LinkedIn
        </Link>
        <Link href={profile.links.scholar} isExternalLink weight="semibold" color="primary">
          Google Scholar
        </Link>
        <Link href={profile.links.github} isExternalLink weight="semibold" color="primary">
          GitHub
        </Link>
      </HStack>
    </VStack>
  );
}

export default function App() {
  return (
    <VStack id="top">
      <Nav />
      <VStack as="main" gap={10} paddingInline={6} paddingBlock={10} maxWidth={1200} className="page">
        <Hero />
        <Highlights />
        <Projects />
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
