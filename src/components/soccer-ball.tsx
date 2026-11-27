import { BASE_POSE, projectPanels } from "@/lib/soccer-ball";

type Props = {
  /** Unique per instance: scopes the gradient and clip-path ids. */
  id: string;
  className?: string;
  /** Roll axis used by the motion bundle, as "x y z". */
  axis?: string;
};

const staticPanels = projectPanels(BASE_POSE);

/**
 * Realistic 32-panel ball rendered as static SVG on the server, so it costs no
 * JS and doubles as the reduced-motion fallback. Motion repaints the panels.
 */
export function SoccerBall({ id, className, axis = "0 0.57 0.82" }: Props) {
  const clip = `ball-clip-${id}`;
  const spec = `ball-spec-${id}`;
  const shade = `ball-shade-${id}`;
  return (
    <svg
      viewBox="-1.04 -1.04 2.08 2.08"
      className={className}
      data-ball={id}
      data-ball-axis={axis}
      aria-hidden
      focusable="false"
    >
      <defs>
        <clipPath id={clip}>
          <circle r="1" />
        </clipPath>
        <radialGradient id={spec} cx="-0.38" cy="-0.44" r="0.62" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={shade} cx="-0.25" cy="-0.3" r="1.35" gradientUnits="userSpaceOnUse">
          <stop offset="0.55" stopColor="#001630" stopOpacity="0" />
          <stop offset="0.85" stopColor="#001630" stopOpacity="0.22" />
          <stop offset="1" stopColor="#001630" stopOpacity="0.5" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <circle r="1" fill="#e9eef5" />
        <g stroke="#1b2433" strokeOpacity="0.55" strokeWidth="0.028" strokeLinejoin="round">
          {staticPanels.map((panel, i) => (
            <path key={i} data-panel d={panel.d} fill={panel.fill} />
          ))}
        </g>
        <circle r="1" fill={`url(#${shade})`} />
        <circle r="1" fill={`url(#${spec})`} />
      </g>
      <circle r="1" fill="none" stroke="#001630" strokeOpacity="0.35" strokeWidth="0.035" />
    </svg>
  );
}
