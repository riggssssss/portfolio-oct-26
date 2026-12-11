import { CurtainLink } from "@/components/CurtainLink";
import { LocalTime } from "@/components/LocalTime";
import { SocialLinks } from "@/components/Shell";
import { feedOrder, shortTitle } from "@/lib/posts";
import type { UI } from "@/lib/i18n";

/** La última línea del case study, bajo el correo: las páginas de la web (`current` es la que
 *  se está viendo), las redes y la hora donde está. */
export function Colophon({ t, current }: { t: UI; current: string }) {
  return (
    <div className="cs-sign">
      <nav className="cs-sign-nav" aria-label={t.pages}>
        <CurtainLink className="text-link" href="/">
          {t.home}
        </CurtainLink>
        {feedOrder.map((p) => (
          <CurtainLink
            key={p.slug}
            className="text-link"
            href={`/posts/${p.slug}`}
            aria-current={p.slug === current ? "page" : undefined}
          >
            {shortTitle(p)}
          </CurtainLink>
        ))}
      </nav>
      <SocialLinks t={t} />
      <LocalTime />
    </div>
  );
}
