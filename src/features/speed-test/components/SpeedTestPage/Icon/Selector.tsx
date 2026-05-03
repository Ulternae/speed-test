interface SelectorProps {
  className?: string;
  style?: React.CSSProperties;
}

const Selector = ({ className, style }: SelectorProps) => {

  return (
    <svg className={className} style={style} width="280" height="280" viewBox="0 0 308 308" fill="none">
      <path d="M165.012 169.498H142.992L148.878 53.418H159.127L165.012 169.498Z" fill="url(#paint0_linear_2080_204)" />
      <defs>
        <linearGradient id="paint0_linear_2080_204" x1="142.992" y1="169.498" x2="142.992" y2="53.418" gradientUnits="userSpaceOnUse">
          <stop className="[stop-color:var(--muted)]" stopOpacity="0" />
          <stop offset="0.3" className="[stop-color:var(--muted)]" stopOpacity="0.75" />
          <stop offset="1" className="[stop-color:currentColor]" />
        </linearGradient>
      </defs>
    </svg>
  );

};

export { Selector };