import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Avatar } from '@astryxdesign/core/Avatar';
import { HStack } from '@astryxdesign/core/HStack';
import { VStack } from '@astryxdesign/core/VStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Link } from '@astryxdesign/core/Link';
import { List, ListItem } from '@astryxdesign/core/List';
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList';
import Rate from '@/components/Rate';
import { Text, Heading } from '@astryxdesign/core/Text';
import { Token } from '@astryxdesign/core/Token';
import { TopNav, TopNavHeading, TopNavItem } from '@astryxdesign/core/TopNav';
import Figure from '@/components/Figure';
import HeroVideo from '@/components/HeroVideo';
import { figures, jobs, pubs, cards, edu, skills, certs } from '@/lib/content';

const CV = '/assets/Jawad_Siddique_CV_no_phone.pdf';
const SCHOLAR = 'https://scholar.google.com/citations?user=2LO7t4AAAAAJ&hl=en';
const MAIL = 'jawad.cuet12+website@gmail.com';
const years = [...new Set(pubs.map((p) => p.y))];

function Band({ id, tone = 'body', children }) {
  return (
    <section id={id} className={`band ${tone}`}>
      <VStack gap={8} className="wrap">{children}</VStack>
    </section>
  );
}

const P = (props) => <Text as="p" display="block" {...props} />;

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav" id="top">
        <TopNav
          label="Sections"
          className="wrap"
          heading={<TopNavHeading heading="Jawad Siddique" headingHref="#top" logo={<span className="mark" aria-hidden="true" />} />}
          endContent={<Button label="Résumé" variant="primary" href={CV} />}
        >
          <TopNavItem label="Work" href="#work" />
          <TopNavItem label="Research" href="#research" />
          <TopNavItem label="Projects" href="#projects" />
          <TopNavItem label="About" href="#about" />
          <TopNavItem label="Contact" href="#contact" />
        </TopNav>
      </header>

      <main id="main">
        <Band>
          <div className="split hero">
            <VStack gap={5}>
              <Heading level={1} className="title">Backend engineer building reliable AI systems.</Heading>
              <P type="large" weight="normal" color="secondary" className="measure">
                Three years shipping data and metrics services at Hertz with Python, FastAPI and AWS. Ten papers on
                drones, vision on edge devices, and keeping LLM agents secure.
              </P>
              <HStack gap={3} wrap="wrap">
                <Button label="See the research" variant="primary" size="lg" href="#research" />
                <Button label="See the work" size="lg" href="#work" />
              </HStack>
              <P color="secondary">Open to new roles. Based in Vernon Hills, Illinois.</P>
            </VStack>
            <HeroVideo />
          </div>
        </Band>

        <section className="band sand slim" aria-label="Key figures">
          <VStack gap={5} className="wrap">
            <Grid columns={{ minWidth: 150, max: 5 }} gap={6}>
              {figures.map(([n, l]) => (
                <VStack gap={1} key={l}>
                  <Text className="number">{n}</Text>
                  <Text color="secondary">{l}</Text>
                </VStack>
              ))}
            </Grid>
            <P type="supporting">
              Citation figures from Google Scholar, December 2026. Engineering figures from production work at Hertz.
            </P>
          </VStack>
        </section>

        <Band id="work">
          <VStack gap={3}>
            <Heading level={2} className="title">Production systems that people price and repair cars with.</Heading>
            <P type="large" weight="normal" color="secondary" className="measure">
              Four roles from 2019 to 2025, from business intelligence in Bangladesh to fleet capacity and damage
              inspection at Hertz.
            </P>
          </VStack>
          <VStack as="ol" className="jobs">
            {jobs.map((j) => (
              <li className="job" key={j.role}>
                <Figure name={j.figure[0]} label={j.figure[1]} />
                <VStack gap={4}>
                  <VStack gap={1}>
                    <Heading level={3}>{j.role}</Heading>
                    <P color="secondary">{j.org}<br /><time>{j.dates}</time></P>
                  </VStack>
                  <ul className="points">{j.points.map((p) => <li key={p}><Text>{p}</Text></li>)}</ul>
                  <HStack gap={2} wrap="wrap">{j.tags.map((t) => <Token key={t} label={t} />)}</HStack>
                </VStack>
              </li>
            ))}
          </VStack>
        </Band>

        <Band id="research" tone="sand">
          <VStack gap={3}>
            <Heading level={2} className="title">Research on AI that has to work outside the lab.</Heading>
            <P type="large" weight="normal" color="secondary" className="measure">
              Ten papers since 2021, 62 citations. Early work taught detectors to spot deer near roads; recent work
              runs vision-language models on edge devices and secures how LLM agents talk to each other.
            </P>
          </VStack>

          <Card padding={8}>
            <div className="split">
              <VStack gap={5}>
                <HStack><Token label="Accepted at IEEE INFOCOM 2027" color="red" /></HStack>
                <Heading level={3} className="subtitle">
                  AgentGuard: towards a zero-trust communication plane for networked LLM agent systems
                </Heading>
                <P>
                  Networked AI agents pass messages, tools and credentials to each other. AgentGuard checks where each
                  message came from before an agent acts on it, and adds almost no delay.
                </P>
                <VStack gap={3}>
                  <Text weight="semibold">Attack success rate</Text>
                  <Rate label="Undefended" value={55.5} />
                  <Rate label="With AgentGuard" value={6.8} variant="neutral" />
                  <Text type="supporting">Added P99 latency: 9 ms.</Text>
                </VStack>
                <HStack gap={5} wrap="wrap">
                  <Link href="https://agllm.vercel.app/" hasUnderline>Interactive demo</Link>
                  <Link href="https://arxiv.org/abs/2612.17184" hasUnderline>arXiv preprint</Link>
                  <Link href="https://github.com/tahmidaxe/AgentGuard-LLM" hasUnderline>Code</Link>
                </HStack>
              </VStack>
              <Figure name="Relay" on="card" play label="Line drawing of a hub whose message paths light up hop by hop" />
            </div>
          </Card>

          <VStack>
            {years.map((y) => (
              <div className="year" key={y}>
                <Heading level={3} className="subtitle">{y}</Heading>
                <VStack as="ul" gap={5}>
                  {pubs.filter((p) => p.y === y).map((p) => (
                    <VStack as="li" key={p.t}>
                      <P weight="semibold">{p.t}</P>
                      <P color="secondary">{p.v}{p.c ? `, ${p.c} citations` : ''}</P>
                      {p.d && <P>{p.d}</P>}
                    </VStack>
                  ))}
                </VStack>
              </div>
            ))}
          </VStack>
          <P><Link href={SCHOLAR} hasUnderline>All publications on Google Scholar</Link></P>
        </Band>

        <Band id="projects">
          <Heading level={2} className="title">Things built on the side.</Heading>
          <Grid columns={{ minWidth: 240, max: 4 }} gap={4}>
            {cards.map((c) => (
              <Card key={c.t} padding={5}>
                <VStack gap={3} height="100%">
                  <Figure name={c.f[0]} label={c.f[1]} on="card" />
                  <VStack>
                    <Heading level={3}>{c.t}</Heading>
                    <P color="secondary">{c.s}</P>
                  </VStack>
                  <P>{c.d}</P>
                  {c.l.length > 0 && (
                    <HStack gap={4} wrap="wrap" className="foot">
                      {c.l.map(([n, u]) => <Link key={u} href={u} hasUnderline>{n}</Link>)}
                    </HStack>
                  )}
                </VStack>
              </Card>
            ))}
          </Grid>
        </Band>

        <Band tone="sand">
          <div className="split top">
            <VStack gap={5}>
              <Heading level={2} className="subtitle">Education</Heading>
              <List hasDividers edge="flush" density="spacious">
                {edu.map(([d, s, w]) => (
                  <ListItem key={d} label={<Text weight="semibold">{d}</Text>}
                    description={<Text color="secondary">{s}<br />{w}</Text>} />
                ))}
              </List>
              <Heading level={2} className="subtitle">Certifications</Heading>
              <List hasDividers edge="flush">
                {certs.map((c) => <ListItem key={c} label={<Text>{c}</Text>} />)}
              </List>
            </VStack>
            <VStack gap={5}>
              <Heading level={2} className="subtitle">Toolkit</Heading>
              <MetadataList label={{ position: 'top' }}>
                {skills.map(([k, v]) => (
                  <MetadataListItem key={k} label={k}>
                    <HStack gap={2} wrap="wrap">
                      {v.split(/, (?![^(]*\))/).map((t) => <Token key={t} label={t} />)}
                    </HStack>
                  </MetadataListItem>
                ))}
              </MetadataList>
            </VStack>
          </div>
        </Band>

        <Band id="about">
          <div className="split">
            <VStack gap={5}>
              <Avatar src="/assets/portrait.jpg" name="Md Jawad Siddique" alt="Portrait of Md Jawad Siddique" size={144} tooltip={false} />
              <Heading level={2} className="title">Engineer by training, researcher by habit.</Heading>
              <P className="measure">
                I grew up in Bangladesh, studied computer science at CUET, and came to Southern Illinois University for
                my master&apos;s, where I spent two years in the BASE Lab teaching models to find deer near roads. At
                Hertz I learned what it takes to keep numbers right when 500 location groups price cars off them every
                fifteen minutes.
              </P>
              <P className="measure">
                Now I&apos;m looking for a team where dependable backend work and applied AI meet. I&apos;m also
                studying for an MBA in data science at Belhaven University.
              </P>
            </VStack>
            <figure className="photo">
              <img src="/assets/horseshoe-bend.jpg" alt="Horseshoe Bend on the Colorado River near Page, Arizona" loading="lazy" width="720" height="720" />
              <figcaption><Text color="secondary">Horseshoe Bend, Page, Arizona. Away from the screen I travel and take photographs.</Text></figcaption>
            </figure>
          </div>
        </Band>
      </main>

      <footer id="contact" className="band sand">
        <VStack gap={8} className="wrap">
          <div className="split">
            <VStack gap={5}>
              <Heading level={2} className="title">Have a hard backend or applied-AI problem? Let&apos;s talk.</Heading>
              <P className="mail"><Link type="inherit" href={`mailto:${MAIL}`} hasUnderline>{MAIL}</Link></P>
              <HStack gap={3} wrap="wrap">
                <Button label="LinkedIn" size="lg" href="https://www.linkedin.com/in/md-jawad-siddique/" />
                <Button label="GitHub" size="lg" href="https://github.com/JawadCUET12" />
                <Button label="Google Scholar" size="lg" href={SCHOLAR} />
                <Button label="Résumé (PDF)" size="lg" href={CV} />
              </HStack>
            </VStack>
            <Figure name="Terrain" on="sand" play label="Line drawing of a field of pillars rising and falling like terrain" />
          </div>
          <P type="supporting">
            © {new Date().getFullYear()} Md Jawad Siddique. Built with Next.js, Astryx and Hairline, hosted on GitHub Pages.
          </P>
        </VStack>
      </footer>
    </>
  );
}
