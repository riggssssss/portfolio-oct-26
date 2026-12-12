import { feedOrder } from "@/lib/posts";
import { localize } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import { getUi, getView, roleFor } from "@/lib/view";
import { Layout, Location, Profile, TopBar } from "@/components/Shell";
import { PostCard } from "@/components/PostCard";
import { HomeFlor } from "@/components/HomeFlor";
import { LangSwitch } from "@/components/LangSwitch";

export default async function Home() {
  const lang = await getLang();
  const t = await getUi(lang);
  const view = await getView();
  const ordered = localize(feedOrder.map((p) => roleFor(p, view)), lang);
  return (
    <>
      <TopBar t={t} plain lead={<LangSwitch lang={lang} label={t.language} />} />
      <Layout aside={<Profile t={t} />} side={<Location t={t} />}>
        <h2 className="sr-only">{t.posts}</h2>
        <div className="feed">
          {ordered.map((p, i) => (
            <PostCard key={p.slug} post={p} first={i === 0} t={t} />
          ))}
        </div>
      </Layout>
      {/* El dibujo del pie de los casos, en grande y asomando por la derecha, con los
          fondos de los proyectos. */}
      <HomeFlor bgs={ordered.flatMap((p) => p.foot ?? [])} />
    </>
  );
}
