import { useEffect, useRef, useState } from "react";
import type { Project } from "../data/portfolio";
import { posterOf } from "../data/portfolio";
import { useSite } from "../i18n";
import { Icon, Logo } from "./Icon";

/** Project details. Grows out of the card that was tapped; Escape, the scrim or X closes it. */
export function ProjectModal({ project, from, onClose }: { project: Project | null; from: HTMLElement | null; onClose: () => void }) {
  const { ui } = useSite();
  const modal = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState<Project | null>(null); // keeps content during the closing fade
  const open = !!project;
  const origin = useRef<HTMLElement | null>(null);
  if (from) origin.current = from;

  useEffect(() => {
    if (project) setShown(project);
    document.body.classList.toggle("lock", open);
    if (!open) { origin.current?.focus({ preventScroll: true }); return; }
    const m = modal.current!, r = from?.getBoundingClientRect(), b = m.getBoundingClientRect();
    if (r) m.style.transformOrigin = `${r.left + r.width / 2 - b.left}px ${r.top + r.height / 2 - b.top}px`;
    if (body.current) body.current.scrollTop = 0;
    const t = setTimeout(() => closeBtn.current?.focus(), 300);

    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      const f = m.querySelectorAll<HTMLElement>("a[href], button");
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    addEventListener("keydown", key);
    return () => { clearTimeout(t); removeEventListener("keydown", key); };
  }, [open]);

  const p = project ?? shown;
  const link = (u?: string) => (u && u !== "#" ? u : undefined); // "#" is a placeholder: no button until the real link is in
  const live = link(p?.live), source = link(p?.source);
  return (
    <>
      <div className={`scrim ${open ? "on" : ""}`} onClick={onClose} />
      <div className={`modal ${open ? "on" : ""}`} ref={modal} role="dialog" aria-modal="true" aria-labelledby="mt" aria-hidden={!open}>
        <div className="mh">
          <b id="mt">{p?.title}</b>
          <button className="ibtn" ref={closeBtn} onClick={onClose} aria-label={ui.close}><Icon name="x" /></button>
        </div>
        {p && (
          <div className="mb" ref={body} key={p.id}>
            {p.film && <div className={`vid ${p.portrait ? "tall" : ""}`}><img src={posterOf(p)} alt={p.title} /></div>}
            <p className="kicker">{p.kind}{ui.comma}{p.year}</p>
            <p className="lead">{p.about}{p.note && <span className="note">({p.note})</span>}</p>
            <dl className="tech">
              {(["languages", "frameworks", "database"] as const).map(k => (
                <div key={k}>
                  <dt>{ui[k]}</dt>
                  <dd className="tags">{p.tech[k].map(s => <span className="tag tool" key={s}><Logo name={s} />{s}</span>)}</dd>
                </div>
              ))}
            </dl>
            {p.more?.map(m => <div className="more" key={m.title}><h4 className="title">{m.title}</h4><p className="muted">{m.text}</p></div>)}
          </div>
        )}
        {p && (live || source) && (
          <div className="mf">
            {live && <a className="btn" href={live} target="_blank" rel="noreferrer"><Icon name="out" />{ui.live}</a>}
            {source && <a className={`btn ${live ? "line" : ""}`} href={source} target="_blank" rel="noreferrer"><Icon name="gh" />{ui.source}</a>}
          </div>
        )}
      </div>
    </>
  );
}
