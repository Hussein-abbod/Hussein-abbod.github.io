import { useLayoutEffect, useRef, useState } from "react";
import { useActiveSection } from "../hooks/motion";
import { useSite } from "../i18n";

const IDS = ["about", "work", "skills", "contact"] as const;

/** Sticky tabs; the orange underline slides to the section in view. */
export function Tabs() {
  const { ui, lang } = useSite();
  const active = useActiveSection(IDS);
  const box = useRef<HTMLDivElement>(null);
  const [ul, setUl] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const place = () => {
      const a = box.current?.querySelector<HTMLAnchorElement>(`a[data-s="${active}"]`);
      if (!a || !box.current) return;
      const b = box.current.getBoundingClientRect(), r = a.getBoundingClientRect();
      setUl({ left: r.left - b.left + r.width * 0.2, width: r.width * 0.6 });
    };
    place();
    document.fonts?.ready.then(place);
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [active, lang]);

  return (
    <nav className="tabs" aria-label={ui.sections}>
      <div className="in" ref={box}>
        {IDS.map(id => (
          <a key={id} href={`#${id}`} data-s={id} className={active === id ? "on" : ""} aria-current={active === id ? "true" : undefined}>{ui[id]}</a>
        ))}
        <span className="ul" style={ul} />
      </div>
    </nav>
  );
}
