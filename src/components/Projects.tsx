import { useRef } from "react";
import type { Project } from "../data/portfolio";
import { Icon } from "./Icon";
import { FilmStack } from "./FilmStack";
import { useSite } from "../i18n";
import { useReveal } from "../hooks/motion";

type Open = (p: Project, from: HTMLElement) => void;

/** Compact row for projects that have no film yet. */
function ProjectRow({ p, onOpen }: { p: Project; onOpen: Open }) {
  const { ui } = useSite();
  const ref = useRef<HTMLButtonElement>(null);
  useReveal(ref);
  return (
    <button ref={ref} className="card prow rv" onClick={e => onOpen(p, e.currentTarget)}>
      <span className="ic"><Icon name={p.cat} /></span>
      <span className="t"><b>{p.title}</b><span>{p.kind}{ui.comma}{p.year}</span></span>
      <span className="go"><Icon name="out" /></span>
    </button>
  );
}

export function Projects({ items, paused, onOpen }: { items: Project[]; paused: boolean; onOpen: Open }) {
  const { ui } = useSite();
  const films = items.filter(p => p.film), rest = items.filter(p => !p.film);
  return (
    <section className="sec" id="work">
      <h2 className="title">{ui.work}</h2>
      <FilmStack items={films} paused={paused} onOpen={onOpen} />
      {rest.length > 0 && <div className="prows">{rest.map(p => <ProjectRow key={p.id} p={p} onOpen={onOpen} />)}</div>}
    </section>
  );
}
