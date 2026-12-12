import { CurtainLink } from "@/components/CurtainLink";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { feedOrder, getPost, posts } from "@/lib/posts";
import { site } from "@/lib/site";
import { localize } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { getUi, getView, orderSections, roleFor } from "@/lib/view";
import { Layout, TopBar } from "@/components/Shell";
import { LangSwitch } from "@/components/LangSwitch";
import { ProjectLink } from "@/components/ProjectLink";
import { Media } from "@/components/Media";
import { Carousel } from "@/components/Carousel";
import { CaseSection } from "@/components/CaseSection";
import { Colophon } from "@/components/Colophon";
import { Flor } from "@/components/Flor";
import { NextCase } from "@/components/NextCase";
import { Toc } from "@/components/Toc";
import { PostStats } from "@/components/PostStats";
import { CopyEmail } from "@/components/Social";
import { CloseLine, ExArrow } from "@/components/Icons";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = getPost((await params).slug);
  if (!found) return {};
  const post = localize(found, await getLang());
  return { title: post.title, description: post.caption };
}

export default async function PostPage({ params }: Props) {
  const found = getPost((await params).slug);
  if (!found) notFound();
  const lang = await getLang();
  const t = await getUi(lang);
  const view = await getView();
  const loc = localize(roleFor(found, view), lang);
  const post = { ...loc, sections: orderSections(loc.sections, view) };

  // El siguiente en el orden del feed; tras el último, el primero.
  const at = feedOrder.findIndex((p) => p.slug === found.slug);
  const next = feedOrder.length > 1 ? localize(feedOrder[(at + 1) % feedOrder.length], lang) : undefined;

  // El primer paso del índice es la cabecera (título, imagen, descripción), en todos los proyectos.
  const aside = (
    <Toc
      label={t.sections}
      items={[{ id: "overview", title: t.overview }, ...post.sections.map((s) => ({ id: s.id, title: s.title }))]}
    />
  );

  // Columna derecha: la web del proyecto, abajo. EN / ES y la X van en la barra.
  const side = post.site ? <ProjectLink href={post.site.href} label={post.site.label} /> : undefined;

  return (
    <>
      {/* La misma barra que el feed: EN / ES y la X en el sitio exacto de EN / ES y
          los iconos de contacto. */}
      <TopBar
        t={t}
        plain
        className="topbar-cs"
        lead={<LangSwitch lang={lang} label={t.language} />}
        actions={
          <>
            <PostStats slug={found.slug} lang={lang} like={t.like} views={t.views} />
            <CurtainLink href="/" className="bar-icon topbar-close" aria-label={t.allPosts}>
              <CloseLine />
            </CurtainLink>
          </>
        }
      />
      <Layout className="cs" aside={aside} side={side}>
        <article>
          {/* Como un post del feed: el título justo encima de la imagen y, en su
              línea, la ficha (rol y web) a la derecha; la descripción, debajo. Al
              abrir, la imagen queda centrada en la pantalla; lo de debajo sigue el flujo. */}
          <header className="cs-top" id="overview">
            <h1 className="cs-title">{post.title}</h1>
            <div className="cs-hero">
              {post.hero ? (
                <Media media={post.hero} priority />
              ) : post.media.length > 1 ? (
                <Carousel items={post.media} label={post.title} of={t.of} />
              ) : (
                <Media media={post.media[0]} priority />
              )}
            </div>
            <div className="cs-foot">
              <p className="cs-intro">{post.caption}</p>
              <dl className="cs-spec">
                <div>
                  <dt className="sr-only">{t.role}</dt>
                  <dd>{post.meta.role}</dd>
                </div>
                {post.meta.status && (
                  <div>
                    <dt className="sr-only">{t.status}</dt>
                    <dd>{post.meta.status}</dd>
                  </div>
                )}
                {post.site && (
                  <div>
                    <dt className="sr-only">{t.website}</dt>
                    <dd>
                      <a className="cs-site" href={post.site.href} target="_blank" rel="noreferrer">
                        {post.site.label} <ExArrow />
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </header>

          {post.sections.map((s, i) => (
            <CaseSection key={s.id} s={s} lang={lang} t={t} lead={i === 0} />
          ))}
        </article>

        <div className="cs-end">
          {/* El dibujo del pie, detrás, con el fondo del siguiente proyecto. */}
          {next?.foot && <Flor bg={next.foot} />}
          {/* El cierre: el correo en grande, que se copia al pulsarlo; debajo, la última línea. */}
          <section className="cs-section cs-contact" aria-label={t.letsTalk}>
            <CopyEmail email={site.email} className="cs-contact-email" t={t} />
            <Colophon t={t} current={found.slug} />
          </section>
        </div>
      </Layout>
      {next && <NextCase key={next.slug} post={next} label={t.nextCase} />}
    </>
  );
}
