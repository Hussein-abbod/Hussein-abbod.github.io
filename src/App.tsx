import { useCallback, useRef, useState } from "react";
import type { Project } from "./data/portfolio";
import { useSite } from "./i18n";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Tabs } from "./components/Tabs";
import { Projects } from "./components/Projects";
import { ProjectModal } from "./components/ProjectModal";
import { About, Contact, Skills } from "./components/Sections";
import { Icon } from "./components/Icon";

export default function App() {
  const { profile, projects, ui, lang } = useSite();
  const [open, setOpen] = useState<{ p: Project; from: HTMLElement } | null>(null);
  const [toast, setToast] = useState(false);
  const timer = useRef(0);

  // Native share sheet on phones, copy the link elsewhere.
  const share = useCallback(async () => {
    const link = new URL(location.href);
    link.searchParams.set("lang", lang); // the link opens in the language it was shared in
    if (navigator.share) { try { await navigator.share({ title: profile.name, url: link.href }); } catch { /* cancelled */ } return; }
    try { await navigator.clipboard.writeText(link.href); } catch { /* blocked */ }
    setToast(true); clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(false), 1800);
  }, [lang, profile.name]);

  return (
    <>
      <Header />
      <div className="page" id="top">
        <Hero onShare={share} />
        <main className="content">
          <Tabs />
          <About />
          <Projects items={projects} paused={!!open} onOpen={(p, from) => setOpen({ p, from })} />
          <Skills />
          <Contact />
        </main>
      </div>
      <ProjectModal project={open?.p ?? null} from={open?.from ?? null} onClose={() => setOpen(null)} />
      <div className={`toast ${toast ? "on" : ""}`} role="status"><i><Icon name="check" /></i>{ui.copied}</div>
    </>
  );
}
