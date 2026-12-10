"use client";

import { useEffect, useRef, useState } from "react";
import { CheckLine, MailLine } from "./Icons";

/** El correo de la barra: un sobre de trazo fino, como LinkedIn y GitHub. Copia
 *  el correo y el sobre pasa a un check que sube desde abajo saliendo de un
 *  desenfoque. Sin permiso de portapapeles, abre el correo. */
export function ContactButton({ email, label, copied }: { email: string; label: string; copied: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <a
      className="bar-icon contact-btn"
      href={`mailto:${email}`}
      aria-label={label}
      data-done={done || undefined}
      onClick={async (e) => {
        e.preventDefault();
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          window.location.href = `mailto:${email}`;
          return;
        }
        setDone(true);
        clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setDone(false), 2000);
      }}
    >
      <span className="contact-icon" aria-hidden="true">
        <MailLine />
        <CheckLine />
      </span>
      <span className="sr-only" aria-live="polite">
        {done ? copied : ""}
      </span>
    </a>
  );
}
