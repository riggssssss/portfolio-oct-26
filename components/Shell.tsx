import { CurtainLink } from "@/components/CurtainLink";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import type { UI } from "@/lib/i18n";
import { ExArrow, GitHub, LinkedIn } from "./Icons";
import { ContactButton } from "./ContactButton";

/** `plain`: sin migas; en el feed el perfil ya dice quién es (decisión del usuario).
 *  `lead`: lo que va en la esquina izquierda en su lugar (en el feed y el case study, EN / ES). */
export function TopBar({
  t,
  crumb,
  plain,
  lead,
  actions,
  className,
}: {
  t: UI;
  crumb?: { label: string; href?: string };
  plain?: boolean;
  lead?: ReactNode;
  /** Lo que va a la derecha en lugar de los iconos de contacto (en el case study, la X). */
  actions?: ReactNode;
  className?: string;
}) {
  const cv = site.links.find((l) => l.label === "CV");
  return (
    <header className={className ? `topbar ${className}` : "topbar"}>
      <div className="topbar-inner">
        {lead}
        {!plain && (
          <nav className="crumbs" aria-label={t.breadcrumb}>
            <CurtainLink href="/" className="crumb-home">
              <img className="avatar xs" src="/img/avatar-4032.jpg" alt="" aria-hidden="true" />
              <span className="crumb-name">{site.name}</span>
            </CurtainLink>
            {crumb && (
              <>
                <span className="crumb-sep" aria-hidden="true">
                  /
                </span>
                <span className="crumb-current" aria-current="page">
                  {crumb.label}
                </span>
              </>
            )}
          </nav>
        )}
        <div className="topbar-actions">
          {actions ?? (
            <>
              {cv && (
                <a className="text-link hide-sm" href={cv.href} target="_blank" rel="noreferrer">
                  CV <ExArrow />
                </a>
              )}
              <SocialLinks t={t} />
            </>
          )}
        </div>
      </div>
    </header>
  );
}

/** LinkedIn, GitHub y el correo, como iconos: en la barra y en la firma del case study. */
export function SocialLinks({ t }: { t: UI }) {
  return (
    <ul className="topbar-social" aria-label={t.links}>
      {site.links.map((l) => {
        const Icon = l.label === "LinkedIn" ? LinkedIn : l.label === "GitHub" ? GitHub : null;
        return (
          Icon && (
            <li key={l.label}>
              <a className="bar-icon" href={l.href} target="_blank" rel="noreferrer" aria-label={l.label}>
                <Icon />
              </a>
            </li>
          )
        );
      })}
      <li>
        <ContactButton email={site.email} label={t.contact} copied={t.emailCopied} />
      </li>
    </ul>
  );
}

export function Profile({ t }: { t: UI }) {
  return (
    <div className="profile">
      <img className="avatar lg" src="/img/avatar-4032.jpg" alt="" aria-hidden="true" />
      <p className="profile-id">{site.name}</p>
      <h1 className="profile-bio">{t.bio}</h1>
      <ul className="pills" aria-label={t.tools}>
        {site.tools.map((t) => (
          <li key={t} className="pill">
            {t}
          </li>
        ))}
      </ul>
      <p className="profile-loc">{t.basedIn}</p>
    </div>
  );
}

/** De dónde es: abajo a la derecha del feed, a la altura de la última línea del perfil. */
export function Location({ t }: { t: UI }) {
  return <p className="location">{t.basedIn}</p>;
}

/** `side`: la columna derecha, a toda la altura y anclada abajo como el perfil. */
export function Layout({
  aside,
  side,
  children,
  className,
}: {
  aside?: ReactNode;
  side?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className ? `layout ${className}` : "layout"}>
      <aside className="aside">
        <div className="aside-sticky">{aside}</div>
      </aside>
      <main className="main" id="content">
        {children}
      </main>
      {side && (
        <aside className="side">
          <div className="aside-sticky">{side}</div>
        </aside>
      )}
    </div>
  );
}

