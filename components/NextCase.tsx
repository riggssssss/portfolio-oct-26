"use client";

import { useEffect, useState } from "react";
import { CurtainLink } from "@/components/CurtainLink";
import { Media } from "@/components/Media";
import { shortTitle, type Post } from "@/lib/posts";

/** El siguiente caso, flotando en pequeño a la derecha, encima del correo: aparece cuando asoma el correo, justo
 *  antes de que acabe el recorrido, y la web del proyecto se va (CSS). */
export function NextCase({ post, label }: { post: Post; label: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const email = document.querySelector(".cs-contact");
    if (!email) return;
    const io = new IntersectionObserver(([e]) => setShown(e.isIntersecting));
    io.observe(email);
    return () => io.disconnect();
  }, []);

  return (
    <CurtainLink href={`/posts/${post.slug}`} className="cs-next" data-shown={shown || undefined} inert={!shown}>
      <Media media={post.media[0]} />
      <p className="cs-next-line">
        <span>{shortTitle(post)}</span>
        <span className="cs-next-label">{label}</span>
      </p>
    </CurtainLink>
  );
}
