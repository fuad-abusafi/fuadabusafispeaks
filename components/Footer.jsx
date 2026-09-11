import { SITE, SOCIAL } from "@/content/site";

export default function Footer() {
  const links = [
    ["Instagram", SOCIAL.instagram],
    ["YouTube", SOCIAL.youtube],
    ["LinkedIn", SOCIAL.linkedin],
    ["Strava", SOCIAL.strava],
    ["Email", SITE.email ? `mailto:${SITE.email}` : ""]
  ].filter(([, href]) => href);

  return (
    <footer className="foot">
      <div className="wrap foot__in">
        <p className="foot__name">Fuad Abu Safi</p>
        <p className="foot__where">MC, facilitator and speaker. Amman, Jordan.</p>
        <nav className="foot__links" aria-label="Social">
          {links.map(([label, href]) => (
            <a key={label} href={href}
               target={href.startsWith("mailto") ? undefined : "_blank"}
               rel={href.startsWith("mailto") ? undefined : "noopener"}>
              {label}
            </a>
          ))}
        </nav>
        <p className="foot__fine">
          © {new Date().getFullYear()} Fuad Abu Safi. Photography from live events and studio sessions.
        </p>
      </div>
    </footer>
  );
}
