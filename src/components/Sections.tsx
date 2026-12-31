import { useSite } from "../i18n";
import { Icon, Logo } from "./Icon";
import { useReveal } from "../hooks/motion";
import type { ReactNode } from "react";

function Reveal({ as: Tag = "div", className = "", children, ...rest }: { as?: "div" | "a"; className?: string; children: ReactNode; href?: string; target?: string; rel?: string }) {
  const ref = useReveal<HTMLElement>();
  return <Tag ref={ref as never} className={`${className} rv`} {...rest}>{children}</Tag>;
}

export function Skills() {
  const { skills, ui } = useSite();
  return (
    <section className="sec" id="skills">
      <h2 className="title">{ui.skills}</h2>
      <div className="sgrid">
        {skills.map(g => (
          <Reveal className="card sgroup" key={g.icon}>
            <header><i><Icon name={g.icon} /></i>{g.group}</header>
            <ul>{g.items.map(s => <li key={s}><Logo name={s} />{s}</li>)}</ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function About() {
  const { profile, services, experience, ui } = useSite();
  return (
    <section className="sec" id="about">
      <h2 className="title">{ui.about}</h2>
      <Reveal className="card about">
        <p className="intro">{profile.intro}</p>
        {profile.story.map(b => <div className="story" key={b.title}><h3>{b.title}</h3><p>{b.text}</p></div>)}
      </Reveal>
      <Reveal className="card about does">
        <h3 className="h">{ui.services}</h3>
        <div className="svcs">
        {services.map(s => (
          <div className="svc" key={s.title}><i><Icon name={s.icon} /></i><div><b>{s.title}</b><span>{s.text}</span></div></div>
        ))}
        </div>
      </Reveal>
      <Reveal className="card about exp">
        <h3 className="h">{ui.experience}</h3>
        <ol>
          {experience.map(j => (
            <li key={j.title}>
              <span className="when">{j.when}</span>
              <b>{j.title}</b>{" " /* keeps Arabic letters from joining across the two */}
              <span className="place">{j.place}</span>
              <p>{j.text}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

export function Contact() {
  const { profile, ui } = useSite();
  return (
    <section className="sec" id="contact">
      <h2 className="title">{ui.contact}</h2>
      <div className="cgrid">
        <Reveal as="a" className="cc wa" href={profile.whatsapp} target="_blank" rel="noreferrer">
          <i><Icon name="chat" /></i><div><b>{ui.whatsapp}</b><span dir="ltr">{profile.phone}</span></div><Icon name="out" className="end" />
        </Reveal>
        <Reveal as="a" className="card cc em" href={`mailto:${profile.email}`}>
          <i><Icon name="mail" /></i><div><b>{ui.emailTitle}</b><span dir="ltr">{profile.email}</span></div><Icon name="out" className="end" />
        </Reveal>
      </div>
      <footer className="foot">© {new Date().getFullYear()} {profile.name}</footer>
    </section>
  );
}
