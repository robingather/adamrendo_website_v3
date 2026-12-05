import type { ReactNode } from 'react';
import styles from './NoteText.module.css';

/* [text](url), **bold**, *italic*. One pass, no nesting: a note is plain prose
   with the odd link, and React elements keep it free of raw HTML. */
const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;

export default function NoteText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    const key = `${at}`;
    if (m[1] !== undefined) {
      const external = /^https?:\/\//.test(m[2]);
      out.push(
        <a
          key={key}
          href={m[2]}
          className={styles.link}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {m[1]}
        </a>
      );
    } else if (m[3] !== undefined) {
      out.push(<strong key={key}>{m[3]}</strong>);
    } else {
      out.push(<em key={key}>{m[4]}</em>);
    }
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
