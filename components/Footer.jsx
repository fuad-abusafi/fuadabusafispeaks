import { SITE, SOCIAL } from "@/content/site";
import Mark from "@/components/Mark";

export default function Footer() {
  const links = [
    ["Instagram", SOCIAL.instagram],
    ["YouTube", SOCIAL.youtube],
    ["LinkedIn", SOCIAL.linkedin],
    ["Strava", SOCIAL.strava],
    ["WhatsApp", SITE.whatsapp]
  ].filter(([, href]) => href);

  return (
    <footer className="foot">
      <div className="wrap foot__in">
        <div className="foot__brand">
          <Mark size={44} />
          <div>
            <p className="foot__name">Fuad Abu Safi <span>Speaks</span></p>
            <p className="foot__where">Keynote speaker · MC · Facilitator. Amman, Jordan.</p>
          </div>
        </div>
        <p className="foot__contact">
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={SITE.phoneHref}>{SITE.phone}</a>
        </p>
        <nav className="foot__links" aria-label="Social">
          {links.map(([label, href]) => (
            <a key={label} href={href} target="_blank" rel="noopener">{label}</a>
          ))}
        </nav>
        <p className="foot__fine">
          © {new Date().getFullYear()} Fuad Abu Safi. Photography from live events, the RUM
          International Marathon and studio sessions.
        </p>
      </div>
    </footer>
  );
}
