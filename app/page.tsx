 "use client";
import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Menu, X, ExternalLink, MapPin, Sparkles } from "lucide-react";
import { defaultContent, type SiteContent } from "@/lib/content";
import { getSupabase } from "@/lib/supabase";

export default function Home() {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    supabase.from("portfolio_content").select("content").eq("id", "main").maybeSingle()
      .then(({ data }) => { if (data?.content) setContent(data.content as SiteContent); });
  }, []);
  const nav = ["About", "Projects", "Skills", "Journey", "Contact"];
  return <main>
    <header className="site-header">
      <a className="wordmark" href="#top">DP<span>.</span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
      </nav>
      <a className="header-cta" href="#contact">Let’s talk <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero section-wrap" id="top">
      <div className="hero-kicker"><span className="status-dot"/> PORTFOLIO / 2026 <span className="kicker-line"/></div>
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">HELLO, I’M</p>
          <h1>{content.name.split(" ")[0]}<br/><em>{content.name.split(" ").slice(1).join(" ") || "Prajapati"}.</em></h1>
          <p className="hero-title">{content.title}</p>
          <p className="hero-intro">{content.intro}</p>
          <div className="hero-actions"><a className="button button-dark" href="#projects">Explore my work <ArrowDownRight size={17}/></a><a className="text-link" href={content.resume} target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={15}/></a></div>
        </div>
        <div className="hero-aside">
          <div className="portrait-frame">
            {content.portrait ? <img src={content.portrait} alt={`${content.name} portrait`}/> : <div className="portrait-placeholder"><span>DP</span><small>YOUR PHOTO<br/>GOES HERE</small></div>}
            <div className="portrait-index">FIG. 01 — PERSONAL PROFILE</div>
          </div>
          <div className="hero-note"><span className="note-mark">✳</span><p>Technology is what I build with.<br/>Creativity is how I make it matter.</p></div>
        </div>
      </div>
      <div className="hero-bottom"><span><MapPin size={14}/> {content.location}</span><span>SCROLL TO EXPLORE <ArrowDownRight size={15}/></span></div>
    </section>

    <section className="intro-band"><div className="section-wrap band-inner"><span className="eyebrow">A LITTLE BIT OF EVERYTHING</span><p>Code meets creativity.<br/><em>Ideas meet execution.</em></p><Sparkles size={25}/></div></section>

    <section className="content-section section-wrap" id="about">
      <div className="section-heading"><span className="section-number">01 / ABOUT</span><h2>Curious by nature.<br/><em>Builder by choice.</em></h2></div>
      <div className="about-grid"><p className="about-lead">{content.about}</p><div className="about-side"><span className="eyebrow">WHAT I VALUE</span>{content.values.map((v,i)=><div className="value-row" key={v}><span>0{i+1}</span>{v}</div>)}</div></div>
    </section>

    <section className="projects-section" id="projects"><div className="section-wrap">
      <div className="section-heading project-heading"><span className="section-number">02 / SELECTED WORK</span><h2>Things I’ve<br/><em>put into motion.</em></h2><p>A selection of projects shaped by curiosity, problem-solving, and a willingness to learn by doing.</p></div>
      <div className="project-list">{content.projects.map((project,i)=><article className="project-card" key={project.name}>
        <div className="project-visual">
          {project.image ? <img src={project.image} alt={`${project.name} preview`}/> : <div className={`project-art art-${i%3}`}><span>{project.number}</span><small>{project.category.toUpperCase()}</small><b>{project.name}</b><i>PROJECT / {project.number}</i></div>}
        </div>
        <div className="project-info"><div className="project-meta"><span>{project.number} — {project.category}</span><span className="project-status">{project.status}</span></div><h3>{project.name}</h3><p>{project.description}</p><ul>{project.details.map(detail=><li key={detail}>{detail}</li>)}</ul><div className="tag-list">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div>
          <div className="project-links">{project.url && <a href={project.url} target="_blank" rel="noreferrer">View project <ArrowUpRight size={15}/></a>}{project.github && <a href={project.github} target="_blank" rel="noreferrer">Source code <Github size={15}/></a>}</div>
        </div>
      </article>)}</div>
    </div></section>

    <section className="content-section section-wrap" id="skills"><div className="section-heading"><span className="section-number">03 / TOOLKIT</span><h2>Different tools.<br/><em>One curious mind.</em></h2></div>
      <div className="skills-grid"><div className="skill-column"><span className="eyebrow">DEVELOPMENT</span><div className="skill-cloud">{content.skills.filter(s=>!["Social Media Ads","CapCut","DaVinci Resolve — learning"].includes(s)).map(s=><span key={s}>{s}</span>)}</div></div>
        <div className="skill-column"><span className="eyebrow">MARKETING</span>{content.marketing.map((s,i)=><div className="list-line" key={s}><span>0{i+1}</span>{s}</div>)}</div>
        <div className="skill-column"><span className="eyebrow">CREATIVE WORK</span>{content.creative.map((s,i)=><div className="list-line" key={s}><span>0{i+1}</span>{s}</div>)}</div>
      </div>
    </section>

    <section className="social-section"><div className="section-wrap"><div className="section-heading"><span className="section-number">04 / BEYOND THE SCREEN</span><h2>Creating, sharing,<br/><em>connecting.</em></h2><p>Content creation has taught me to think about attention, storytelling, and the people on the other side of the screen.</p></div>
      <div className="social-grid">{content.socials.map(s=><a className="social-card" key={s.platform} href={s.url} target="_blank" rel="noreferrer"><div className="social-top"><span>{s.platform.toUpperCase()}</span><ArrowUpRight size={18}/></div><strong>{s.metric}</strong><h3>{s.handle}</h3><p>{s.note}</p></a>)}</div>
    </div></section>

    <section className="content-section section-wrap" id="journey"><div className="section-heading"><span className="section-number">05 / THE JOURNEY</span><h2>Learning is<br/><em>the long game.</em></h2></div>
      <div className="education-list">{content.education.map((e,i)=><div className="education-row" key={e.qualification}><span className="edu-index">0{i+1}</span><div><h3>{e.qualification}</h3><p>{e.institution}</p></div><span className="edu-result">{e.result}</span><span className="edu-year">{e.year}</span></div>)}</div>
      <div className="journey-note"><span className="eyebrow">CURRENTLY EXPLORING</span><p>Growing as a developer, learning the craft of digital marketing, and building things that connect technology with real people.</p></div>
    </section>

    <footer id="contact"><div className="section-wrap footer-wrap"><span className="section-number">06 / CONTACT</span><h2>Have an idea?<br/><em>Let’s make it real.</em></h2><p>{content.availability}</p><a className="footer-email" href={`mailto:${content.email}`}>{content.email}<ArrowUpRight size={22}/></a>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {content.name}</span><span>{content.location}</span><div className="footer-links"><a href={content.github} target="_blank" rel="noreferrer"><Github size={17}/></a><a href={content.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/></a><a href={`mailto:${content.email}`}><Mail size={17}/></a></div><a href="#top">BACK TO TOP ↑</a></div>
      <a className="admin-shortcut" href="/admin">Admin access</a>
    </div></footer>
  </main>;
}
