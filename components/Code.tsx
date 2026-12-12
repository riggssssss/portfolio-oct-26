import type { CSSProperties } from "react";
import { codeFiles } from "@/lib/code";
import type { Lang } from "@/lib/i18n";
import type { CodeBlock } from "@/lib/posts";
import { CodeWindow } from "./CodeWindow";

/* Colores de la sintaxis, los justos: comentarios, palabras del lenguaje y valores (textos,
   números y expresiones regulares). En el orden en que se prueban. */
const TOKEN =
  /(?<c>\/\/.*)|(?<v>'[^']*'|"[^"]*"|`[^`]*`|(?<=[=([,!] ?)\/(?![/ ])(?:\\.|\[[^\]]*\]|[^/\\])+\/[a-z]*|\b\d[\d.]*\b)|(?<k>\b(?:export|function|const|let|if|else|return|for|new|try|catch|null|true|false|as|string|number|boolean)\b)/g;

function Line({ text }: { text: string }) {
  const out = [];
  let at = 0;
  for (const m of text.matchAll(TOKEN)) {
    if (m.index > at) out.push(text.slice(at, m.index));
    const kind = m.groups!.c ? "c" : m.groups!.v ? "v" : "k";
    out.push(
      <span key={m.index} className={`code-${kind}`}>
        {m[0]}
      </span>,
    );
    at = m.index + m[0].length;
  }
  out.push(text.slice(at));
  return <li>{out}</li>;
}

/** Fragmentos de código reales en una ventana de editor sobre el fondo del proyecto (petición del
 *  usuario, por andreas.vision). Solo en la vista de frontend (lib/view.ts). */
export function Code({ code, lang }: { code: CodeBlock; lang: Lang }) {
  return (
    <CodeWindow
      label={lang === "es" ? "Archivos" : "Files"}
      style={{ "--code-bg": code.bg, "--code-tint": code.tint } as CSSProperties}
      files={codeFiles(code.set, lang).map((f) => ({
        file: f.file,
        note: f.note,
        lines: (
          <ol className="code-lines">
            {f.code.split("\n").map((l, i) => (
              <Line key={i} text={l} />
            ))}
          </ol>
        ),
      }))}
    />
  );
}
