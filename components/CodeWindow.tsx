"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";

/** La ventana: los archivos a la izquierda y el código del elegido a la derecha; debajo, qué hace.
 *  Todos están en la misma celda, así que la altura no cambia al pasar de uno a otro. */
export function CodeWindow({
  files,
  label,
  style,
}: {
  files: { file: string; note: string; lines: ReactNode }[];
  label: string;
  style: CSSProperties;
}) {
  const [on, setOn] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const keys = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (on + step + files.length) % files.length;
    setOn(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="cs-code" style={style}>
      <div className="code-stage">
        <div className="code-win" data-one={files.length === 1 || undefined}>
          <div className="code-files" role="tablist" aria-label={label} onKeyDown={keys}>
            {files.map((f, i) => (
              <button
                key={f.file}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-t${i}`}
                aria-selected={i === on}
                aria-controls={`${id}-p${i}`}
                tabIndex={i === on ? 0 : -1}
                onClick={() => setOn(i)}
              >
                {f.file}
              </button>
            ))}
          </div>
          <div className="code-panes">
            {files.map((f, i) => (
              <div
                key={f.file}
                role="tabpanel"
                id={`${id}-p${i}`}
                aria-labelledby={`${id}-t${i}`}
                className="code-pane"
                tabIndex={0}
                data-on={i === on || undefined}
                inert={i !== on}
              >
                {f.lines}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="code-notes">
        {files.map((f, i) => (
          <p key={f.file} className="cs-p" data-on={i === on || undefined} aria-hidden={i !== on}>
            {f.note}
          </p>
        ))}
      </div>
    </div>
  );
}
