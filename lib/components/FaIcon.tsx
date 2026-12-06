import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';

/* Icons: Font Awesome Free (https://fontawesome.com), CC BY 4.0, drawn
   straight from the icon definition, so no Font Awesome CSS is needed. */
export default function FaIcon({ icon, className }: { icon: IconDefinition; className?: string }) {
  const [width, height, , , path] = icon.icon;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className={className}>
      {(Array.isArray(path) ? path : [path]).map((d) => (
        <path key={d} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}
