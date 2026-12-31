import { useSite } from "../i18n";
import { Icon } from "./Icon";
import { Mark } from "./Mark";

export function Header() {
  const { profile, ui, lang, setLang } = useSite();
  return (
    <header className="hdr">
      <div className="in">
        <a className="brand" href="#top" aria-label={profile.name}><Mark /><span className="nm">{profile.name}</span></a>
        <div className="acts">
          <div className={`lang ${lang}`} role="group" aria-label={ui.language}>
            <button lang="en" aria-pressed={lang === "en"} onClick={() => lang !== "en" && setLang("en")}>English</button>
            <button lang="ar" aria-pressed={lang === "ar"} onClick={() => lang !== "ar" && setLang("ar")}>العربية</button>
          </div>
          <a className="ibtn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="gh" /></a>
          <a className="ibtn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="in" /></a>
        </div>
      </div>
    </header>
  );
}
