/* The AR monogram (identity/mark.svg, also the favicon), drawn inline in
   currentColor so it takes the ink of wherever it sits: a ruled square with
   the letters inside, no fill behind. */
export default function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        fill="currentColor"
        d="M4.07 22.5H7.01L7.98 19.48H12.59L13.59 22.5H16.55L12 9.5H8.51ZM8.64 17.4 9.01 16.23C9.41 14.92 9.79 13.37 10.23 11.59C10.68 13.36 11.09 14.89 11.51 16.23L11.9 17.4Z M17.75 22.5H20.41V17.86H22.51L24.98 22.5H27.93L25.17 17.43C26.65 16.79 27.47 15.51 27.47 13.73C27.47 11.18 25.78 9.5 22.82 9.5H17.75ZM20.41 15.7V11.7H22.32C23.96 11.7 24.72 12.42 24.72 13.73C24.72 15.03 23.96 15.7 22.33 15.7Z"
      />
    </svg>
  );
}
