import { useEffect, useLayoutEffect, useRef } from "react";
import { useSite } from "../i18n";
import { Icon } from "./Icon";
import { reducedMotion } from "../hooks/motion";

/** Navy cover with the outlined name behind the cutout photo, then the profile card. */
export function Hero({ onShare }: { onShare: () => void }) {
  const { profile, ui } = useSite();
  const cover = useRef<HTMLDivElement>(null);
  const w1 = useRef<HTMLDivElement>(null);
  const w2 = useRef<HTMLDivElement>(null);
  const person = useRef<HTMLImageElement>(null);

  // Size both words so "Hussein" spans the cover width.
  useLayoutEffect(() => {
    const fit = () => {
      const c = cover.current, a = w1.current, b = w2.current;
      if (!c || !a || !b) return;
      a.style.fontSize = "100px";
      const size = (100 * c.clientWidth * 0.94) / (a.firstElementChild as HTMLElement).offsetWidth + "px";
      a.style.fontSize = b.style.fontSize = size;
    };
    fit();
    document.fonts?.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);

  // Depth: layers drift at different speeds (scroll on phones, pointer on desktop).
  useEffect(() => {
    if (reducedMotion()) return;
    const c = cover.current!;
    const tgt = { mx: 0, my: 0 }, cur = { mx: 0, my: 0, s: 0 };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = c.getBoundingClientRect();
      tgt.mx = ((e.clientX - r.left) / r.width) * 2 - 1;
      tgt.my = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const leave = () => { tgt.mx = 0; tgt.my = 0; };
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerleave", leave);
    let raf = 0;
    const tick = () => {
      const s = innerWidth < 980 ? Math.min(1, Math.max(0, scrollY / 410)) : 0;
      cur.mx += (tgt.mx - cur.mx) * 0.08; cur.my += (tgt.my - cur.my) * 0.08; cur.s += (s - cur.s) * 0.2;
      const { mx, my, s: k } = cur;
      person.current!.style.translate = `calc(-50% + ${mx * 8}px) ${my * 4 + k * 60}px`;
      person.current!.style.scale = String(1 - k * 0.05);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); c.removeEventListener("pointermove", move); c.removeEventListener("pointerleave", leave); };
  }, []);

  // Light on the name follows the mouse while the cursor is over the name; otherwise the CSS sweep runs.
  useEffect(() => {
    const c = cover.current!;
    const spans = [w1.current!, w2.current!].map(w => w.firstElementChild as HTMLElement);
    const spots = spans.map(s => s.querySelector<HTMLElement>(".spot")!);
    let x = 0, cur = NaN, on = false, raf = 0;
    const over = (e: PointerEvent) => {
      const [a, b] = spans.map(s => s.getBoundingClientRect());
      const pad = 16;
      return e.clientY > a.top - pad && e.clientY < b.bottom + pad &&
        e.clientX > Math.min(a.left, b.left) - pad && e.clientX < Math.max(a.right, b.right) + pad;
    };
    const set = (v: boolean) => { if (v !== on) { on = v; c.classList.toggle("follow", v); if (v) cur = NaN; } };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      set(over(e));
    };
    const leave = () => set(false);
    const tick = () => {
      if (on) {
        cur = Number.isNaN(cur) ? x : cur + (x - cur) * 0.18;
        spans.forEach((s, i) => {
          const r = s.getBoundingClientRect();
          const f = (cur - r.left) / r.width;          // cursor across the word, 0..1
          const p = (1.25 - f) / 1.5;                   // mask position that centres the light on it
          spots[i].style.setProperty("--p", `${p * 100}%`);
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); c.removeEventListener("pointermove", move); c.removeEventListener("pointerleave", leave); };
  }, []);

  return (
    <aside className="profile">
      <div className="cover" ref={cover} dir="ltr">
        <div className="glow" />
        <div className="dots" />
        <div className="word" ref={w1} aria-hidden="true"><span>{profile.first}<span className="shine">{profile.first}</span><span className="shine spot">{profile.first}</span></span></div>
        <div className="word w2" ref={w2} aria-hidden="true"><span>{profile.last}<span className="shine">{profile.last}</span><span className="shine spot">{profile.last}</span></span></div>
        <div className="ctop">
          <button className="glass" onClick={onShare} aria-label={ui.share}><Icon name="share" /></button>
        </div>
        <img className="person" ref={person} src={profile.photo} alt={`${ui.portrait} ${profile.name}`} />
      </div>

      <div className="card pcard">
        <h1 className="h">{profile.name}<Icon name="badge" /></h1>
        <div className="role">{profile.role}</div>
        <p className="bio">{profile.bio}</p>
        <div className="meta">
          {profile.available && <span className="live"><i />{ui.available}</span>}
          <span className="tag"><Icon name="chat" />{profile.languages}</span>
        </div>
        <div className="row">
          <a className="btn" href={`mailto:${profile.email}`}><Icon name="mail" />{ui.email}</a>
          <a className="btn line" href={profile.cv} download><Icon name="dl" />{ui.cv}</a>
        </div>
      </div>
    </aside>
  );
}
