import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "../data/portfolio";
import { posterOf, videoOf } from "../data/portfolio";
import { useSite } from "../i18n";
import { reducedMotion } from "../hooks/motion";
import { Icon } from "./Icon";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Project films as a deck driven by the page scroll. Each card sticks under the tabs, the next one slides
 * up over it, and the covered card sinks back. Only the front card plays.
 */
export function FilmStack({ items, paused, onOpen }: { items: Project[]; paused: boolean; onOpen: (p: Project, from: HTMLElement) => void }) {
  const { ui } = useSite();
  const [front, setFront] = useState(0);
  const [visible, setVisible] = useState(false);
  const [wanted, setWanted] = useState(() => !reducedMotion()); // what the visitor asked for: play or pause
  const [muted, setMuted] = useState(true); // browsers only autoplay silent video
  const [ready, setReady] = useState<Record<number, boolean>>({}); // has shown a first frame

  const deck = useRef<HTMLDivElement>(null);
  const slots = useRef<(HTMLElement | null)[]>([]);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const films = useRef<(HTMLVideoElement | null)[]>([]);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const playing = wanted && visible && !paused;

  // Scroll position -> card poses. Written straight to the DOM, one update per frame.
  useEffect(() => {
    const still = reducedMotion();
    let id = 0;
    const pose = () => {
      id = 0;
      const els = slots.current.filter(Boolean) as HTMLElement[];
      const h = els[0].offsetHeight;
      // 1 = still a full card below its resting place, 0 = resting on the deck
      const away = els.map(el => clamp((el.getBoundingClientRect().top - (parseFloat(getComputedStyle(el).top) || 0)) / h));
      let now = 0, depth = 0;
      away.forEach((a, i) => { if (i && a < 0.5) now = i; });
      for (let i = els.length - 1; i >= 0; i--) {
        const card = cards.current[i]!, a = i ? away[i] : 0;
        if (!still) card.style.transform = `perspective(1400px) translateY(${-depth * 4}px) scale(${1 - depth * 0.04 - a * 0.04}) rotateX(${a * -7}deg)`;
        card.style.setProperty("--dim", String(clamp(depth) * 0.45));
        depth += 1 - a;
      }
      setFront(now);
      const box = deck.current!.getBoundingClientRect();
      setVisible(box.top < innerHeight * 0.75 && box.bottom > innerHeight * 0.35);
    };
    const ask = () => { id ||= requestAnimationFrame(pose); };
    pose();
    addEventListener("scroll", ask, { passive: true });
    const size = new ResizeObserver(ask); // language, fonts and window size all move the cards
    size.observe(document.body);
    return () => { cancelAnimationFrame(id); removeEventListener("scroll", ask); size.disconnect(); };
  }, []);

  useEffect(() => {
    films.current.forEach((f, i) => { if (f) { f.muted = muted || i !== front; if (i !== front || !playing) f.pause(); } });
    if (!playing) return;
    const v = films.current[front];
    v?.play().catch((e: DOMException) => { if (e.name === "NotAllowedError") { if (v.muted) setWanted(false); else setMuted(true); } });
  }, [front, playing, muted]);

  // Progress line of the front film, outside React so it does not re-render every frame.
  useEffect(() => {
    if (!playing) return;
    let id = 0;
    const draw = () => {
      const v = films.current[front], b = bars.current[front];
      if (v?.duration && b) b.style.transform = `scaleX(${v.currentTime / v.duration})`;
      id = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(id);
  }, [front, playing]);

  /** Scrolls so that card i is the front one. */
  const bring = useCallback((i: number) => {
    const el = slots.current[i]!, gap = parseFloat(getComputedStyle(el).marginBottom) || 0;
    const top = deck.current!.getBoundingClientRect().top + scrollY + i * (el.offsetHeight + gap);
    scrollTo({ top: top - (parseFloat(getComputedStyle(el).top) || 0) + 1, behavior: reducedMotion() ? "auto" : "smooth" });
  }, []);

  const fullscreen = (i: number) => {
    const v = films.current[i] as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    const el = v?.closest<HTMLElement>(".stage");
    if (document.fullscreenElement) document.exitFullscreen();
    else if (el?.requestFullscreen) el.requestFullscreen().catch(() => {});
    else v?.webkitEnterFullscreen?.(); // iPhone
  };

  return (
    <div className="deck" ref={deck}>
      {items.map((p, i) => (
        <article
          className="slot" key={p.id} ref={el => { slots.current[i] = el; }} aria-labelledby={`film-${p.id}`}
          onFocus={e => { if (i !== front && e.target.matches(":focus-visible")) bring(i); }}
        >
          <div className={`fcard card ${p.portrait ? "tall" : ""}`} ref={el => { cards.current[i] = el; }}>
            <div className="hd" onClick={() => { if (i !== front) bring(i); }}>
              <span className="ic"><Icon name={p.cat} /></span>
              <div className="t"><h3 className="h" id={`film-${p.id}`}>{p.title}</h3><div className="kind">{p.kind}</div></div>
            </div>
            <div className={`stage ${p.portrait ? "tall" : ""}`}>
              <img src={posterOf(p)} alt="" />
              <video
                ref={el => { films.current[i] = el; }}
                className={ready[i] ? "ready" : ""} aria-label={`${p.title} ${ui.film}`}
                src={videoOf(p.id)} muted loop playsInline
                preload={visible && (i === front || i === front + 1) ? "auto" : "none"}
                onPlaying={() => setReady(r => (r[i] ? r : { ...r, [i]: true }))}
              />
              <button className="tap" onClick={() => (i === front ? setWanted(w => !w) : bring(i))} aria-label={wanted ? ui.pause : ui.play}>
                <span className={`big ${wanted ? "" : "on"}`}><Icon name="play" /></span>
              </button>
              <span className="bar"><i ref={el => { bars.current[i] = el; }} /></span>
            </div>
            <div className="txt">
              <p>{p.summary}</p>
              <ul>{p.points.map(s => <li key={s}><Icon name="check" />{s}</li>)}</ul>
            </div>
            <div className="do">
              <button className="btn sm" onClick={() => onOpen(p, cards.current[i]!)}>{ui.details}</button>
              <button className="ibtn" onClick={() => setMuted(m => !m)} aria-label={muted ? ui.soundOn : ui.mute}><Icon name={muted ? "mute" : "sound"} /></button>
              <button className="ibtn" onClick={() => fullscreen(i)} aria-label={ui.full}><Icon name="full" /></button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
