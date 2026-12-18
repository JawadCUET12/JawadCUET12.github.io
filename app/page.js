import HeroVideo from '@/components/HeroVideo';
import { figures, jobs, pubs, cards, edu, skills, certs } from '@/lib/content';

const CV = '/assets/Jawad_Siddique_CV_no_phone.pdf';
const SCHOLAR = 'https://scholar.google.com/citations?user=2LO7t4AAAAAJ&hl=en';
const A0 = 2019, A1 = 2026;
const pct = (x) => ((x - A0) / (A1 - A0)) * 100;
const years = [...new Set(pubs.map((p) => p.y))];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav">
        <div className="wrap navrow">
          <a className="brand" href="#top" aria-label="Back to top">
            <span className="mark" aria-hidden="true" />Jawad Siddique
          </a>
          <nav className="links scroll" aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#research">Research</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn small" href={CV}>Résumé</a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="wrap herogrid">
            <div className="herotext">
              <p className="kicker">Md Jawad Siddique · Vernon Hills, Illinois · open to new roles</p>
              <h1>Backend engineer building reliable AI systems.</h1>
              <p className="lede">
                Three years shipping data and metrics services at Hertz with Python, FastAPI and AWS. Ten papers on
                drones, vision on edge devices, and keeping LLM agents secure.
              </p>
              <div className="ctas">
                <a className="btn lime" href="#research">See the research</a>
                <a className="btn ghost" href="#work">See the work</a>
              </div>
            </div>
            <HeroVideo />
          </div>
        </section>

        <section className="figures" aria-label="Key figures">
          <div className="wrap figgrid">
            {figures.map(([n, l]) => (
              <div className="fig" key={l}><b>{n}</b><span>{l}</span></div>
            ))}
          </div>
          <p className="wrap note">
            Citation figures from Google Scholar, December 2026. Engineering figures from production work at Hertz.
          </p>
        </section>

        <section className="work" id="work">
          <div className="wrap">
            <h2>Production systems that people price and repair cars with.</h2>
            <p className="intro">
              Four roles from 2019 to 2025, from business intelligence in Bangladesh to fleet capacity and damage
              inspection at Hertz.
            </p>
            <div className="axis" aria-hidden="true">
              {[2019, 2020, 2021, 2022, 2023, 2024, 2025].map((y) => <span key={y}>{y}</span>)}
            </div>
            <ol className="jobs">
              {jobs.map((j) => (
                <li className="job" key={j.role}>
                  <div className="span" aria-hidden="true">
                    <i style={{ left: `${pct(j.start)}%`, width: `${pct(j.end) - pct(j.start)}%` }} />
                  </div>
                  <div className="jobhead">
                    <h3>{j.role}</h3>
                    <p>{j.org} · <time>{j.dates}</time></p>
                  </div>
                  <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <p className="chips">{j.tags.map((t) => <span key={t}>{t}</span>)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="research" id="research">
          <div className="wrap">
            <h2>Research on AI that has to work outside the lab.</h2>
            <p className="intro">
              Ten papers since 2021, 62 citations. Early work taught detectors to spot deer near roads; recent work
              runs vision-language models on edge devices and secures how LLM agents talk to each other.
            </p>

            <article className="feature">
              <div>
                <p className="tag">Accepted · IEEE INFOCOM 2027</p>
                <h3>AgentGuard: towards a zero-trust communication plane for networked LLM agent systems</h3>
                <p>
                  Networked AI agents pass messages, tools and credentials to each other. AgentGuard checks where each
                  message came from before an agent acts on it, and adds almost no delay.
                </p>
                <p className="actions">
                  <a href="https://agllm.vercel.app/">Interactive demo</a>
                  <a href="https://arxiv.org/abs/2612.17184">arXiv preprint</a>
                  <a href="https://github.com/tahmidaxe/AgentGuard-LLM">Code</a>
                </p>
              </div>
              <div className="bars" aria-label="Attack success rate">
                <p className="barlabel">Attack success rate</p>
                <div className="bar"><span>Undefended</span><div><i style={{ width: '55.5%' }} /></div><b>55.5%</b></div>
                <div className="bar good"><span>With AgentGuard</span><div><i style={{ width: '6.8%' }} /></div><b>6.8%</b></div>
                <p className="barnote">Added P99 latency: 9 ms.</p>
              </div>
            </article>

            <div className="pubs">
              {years.map((y) => (
                <div className="year" key={y}>
                  <h3>{y}</h3>
                  <ul>
                    {pubs.filter((p) => p.y === y).map((p) => (
                      <li key={p.t}>
                        <p className="pt">{p.t}</p>
                        <p className="pv">{p.v}{p.c ? ` · ${p.c} citations` : ''}</p>
                        {p.d && <p className="pd">{p.d}</p>}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="more"><a href={SCHOLAR}>All publications on Google Scholar</a></p>
          </div>
        </section>

        <section className="projects compact" id="projects">
          <div className="wrap">
            <h2>Things built on the side.</h2>
            <div className="cards">
              {cards.map((c) => (
                <article className="card" key={c.t}>
                  <h3>{c.t}</h3>
                  <p className="cs">{c.s}</p>
                  <p>{c.d}</p>
                  {c.l.length > 0 && (
                    <p className="actions">{c.l.map(([n, u]) => <a key={u} href={u}>{n}</a>)}</p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="school">
          <div className="wrap schoolgrid">
            <div>
              <h2>Education</h2>
              <ul className="edu">
                {edu.map(([d, s, w]) => (
                  <li key={d}><b>{d}</b><span>{s}</span><time>{w}</time></li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Toolkit</h2>
              <dl className="skills">
                {skills.map(([k, v]) => [<dt key={k}>{k}</dt>, <dd key={`${k}-v`}>{v}</dd>])}
              </dl>
              <h3>Certifications</h3>
              <ul className="certs">{certs.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="wrap aboutgrid">
            <img className="portrait" src="/assets/portrait.jpg" alt="Portrait of Md Jawad Siddique" width="368" height="368" />
            <div>
              <h2>Engineer by training, researcher by habit.</h2>
              <p>
                I grew up in Bangladesh, studied computer science at CUET, and came to Southern Illinois University for
                my master&apos;s, where I spent two years in the BASE Lab teaching models to find deer near roads. At
                Hertz I learned what it takes to keep numbers right when 500 location groups price cars off them every
                fifteen minutes.
              </p>
              <p>
                Now I&apos;m looking for a team where dependable backend work and applied AI meet. I&apos;m also
                starting an MBA in data science at Belhaven University.
              </p>
            </div>
            <figure className="travel">
              <img src="/assets/horseshoe-bend.jpg" alt="Horseshoe Bend on the Colorado River near Page, Arizona" loading="lazy" width="720" height="720" />
              <figcaption>Horseshoe Bend, Page, Arizona. Away from the screen I travel and take photographs.</figcaption>
            </figure>
          </div>
        </section>
      </main>

      <footer className="contact" id="contact">
        <div className="wrap">
          <h2>Have a hard backend or applied-AI problem? Let&apos;s talk.</h2>
          <p className="mail"><a href="mailto:jawad.cuet12+website@gmail.com">jawad.cuet12+website@gmail.com</a></p>
          <ul className="social">
            <li><a href="https://www.linkedin.com/in/md-jawad-siddique/">LinkedIn</a></li>
            <li><a href="https://github.com/JawadCUET12">GitHub</a></li>
            <li><a href={SCHOLAR}>Google Scholar</a></li>
            <li><a href={CV}>Résumé (PDF)</a></li>
          </ul>
          <p className="fine">© {new Date().getFullYear()} Md Jawad Siddique. Built with Next.js, hosted on GitHub Pages.</p>
        </div>
      </footer>
    </>
  );
}
