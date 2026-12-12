/**
 * Fig. 1 of the Mobyia case study: one assistant turn and trip following.
 * Ink on paper, with vermilion kept for the four numbered steps only.
 * Deliberately high level: it shows the parts, not how they work inside.
 */

const INK = "var(--color-ink)";
const CARD = "var(--color-card)";
const SOFT = "var(--color-ink-soft)";

function Box({
  x,
  y,
  w,
  h,
  title,
  lines = [],
  rx = 6,
  size = 15,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  lines?: string[];
  rx?: number;
  size?: number;
}) {
  const cx = x + w / 2;
  const total = 1 + lines.length;
  const first = y + h / 2 - ((total - 1) * 16) / 2 + 5;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={rx} fill={CARD} stroke={INK} strokeWidth={1.5} />
      <text x={cx} y={first} textAnchor="middle" fontSize={size} fontWeight={600} fill={INK}>
        {title}
      </text>
      {lines.map((l, i) => (
        <text key={l} x={cx} y={first + 16 * (i + 1)} textAnchor="middle" fontSize={12.5} fill={SOFT}>
          {l}
        </text>
      ))}
    </g>
  );
}

function Step({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={11} fill="var(--color-vermilion)" />
      <text x={x} y={y + 4.2} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--color-paper)">
        {n}
      </text>
    </g>
  );
}

function Label({
  x,
  y,
  children,
  anchor = "start",
  rotate,
}: {
  x: number;
  y: number;
  children: string;
  anchor?: "start" | "middle" | "end";
  rotate?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={11}
      letterSpacing="0.06em"
      fill={SOFT}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
    >
      {children.toUpperCase()}
    </text>
  );
}

export default function MobyiaArchitecture({ className = "" }: { className?: string }) {
  const line = { stroke: INK, strokeWidth: 1.4, fill: "none", markerEnd: "url(#mob-arrow)" } as const;
  const dashed = { ...line, strokeDasharray: "5 4" } as const;

  return (
    <svg
      viewBox="0 0 1040 590"
      role="img"
      aria-labelledby="mob-arch-title mob-arch-desc"
      className={className}
      fontFamily="inherit"
    >
      <title id="mob-arch-title">Mobyia architecture</title>
      <desc id="mob-arch-desc">
        The iPhone app talks to the API, which stores each turn in PostgreSQL and hands it to the
        worker. The worker runs the assistant: an agent on GPT-6 Luna, with Claude Haiku as fallback, that calls the transit MCP
        server, which uses OpenTripPlanner and the operators’ live feeds and service alerts. Results stream back to the
        app. The worker also follows trips and sends push notifications and Live Activity updates.
      </desc>
      <defs>
        <marker id="mob-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={INK} />
        </marker>
      </defs>

      {/* Frames */}
      <rect x={225} y={40} width={505} height={490} rx={10} fill="none" stroke={INK} strokeOpacity={0.45} strokeDasharray="2 5" />
      <Label x={243} y={64}>Google Cloud · europe-west1</Label>
      <rect x={760} y={136} width={270} height={196} rx={10} fill="none" stroke={INK} strokeOpacity={0.45} strokeDasharray="2 5" />
      <Label x={776} y={158}>transit-be-mcp · own repo</Label>

      {/* App */}
      <Box x={20} y={232} w={150} h={116} title="iPhone app" lines={["SwiftUI · iOS 18+", "Live Activity", "widget · Siri"]} />

      {/* App <-> API */}
      <path d="M170 280 H200 V133 H246" {...line} markerStart="url(#mob-arrow)" />
      <Label x={192} y={212} anchor="middle" rotate={-90}>HTTPS · stream</Label>

      {/* API */}
      <Box x={250} y={90} w={200} h={86} title="API" lines={["accounts · conversations", "streamed answers"]} />

      {/* API -> Worker */}
      <path d="M350 176 V296" {...line} />
      <Label x={362} y={242}>hand over the turn</Label>
      <Step x={327} y={236} n={1} />

      {/* Worker */}
      <Box x={250} y={300} w={200} h={100} title="Worker" lines={["assistant agent", "trip following"]} />
      <Step x={250} y={300} n={2} />

      {/* Scheduler -> Worker */}
      <rect x={270} y={466} width={160} height={34} rx={17} fill={CARD} stroke={INK} strokeWidth={1.4} />
      <text x={350} y={487.5} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={INK}>
        Trip following
      </text>
      <path d="M350 466 V404" {...line} />
      <Step x={270} y={466} n={4} />

      {/* Database */}
      <g>
        <path d="M510 200 V290 A85 10 0 0 0 680 290 V200" fill={CARD} stroke={INK} strokeWidth={1.5} />
        <ellipse cx={595} cy={200} rx={85} ry={10} fill={CARD} stroke={INK} strokeWidth={1.5} />
        <text x={595} y={248} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK}>
          PostgreSQL
        </text>
        <text x={595} y={265} textAnchor="middle" fontSize={11.5} fill={SOFT}>
          conversations · trips
        </text>
      </g>

      {/* API -> DB, DB -> API (notify) */}
      <path d="M450 112 H625 V186" {...line} />
      <Label x={468} y={104}>store</Label>
      <path d="M555 190 V152 H454" {...dashed} />
      <Label x={468} y={146}>stream back</Label>
      <Step x={555} y={171} n={3} />

      {/* Worker -> DB */}
      <path d="M450 322 H625 V304" {...line} />
      <Label x={468} y={315}>results</Label>

      {/* Worker -> external bus */}
      <path d="M450 360 H740" stroke={INK} strokeWidth={1.4} fill="none" />
      <path d="M740 80 V470" stroke={INK} strokeWidth={1.4} fill="none" />
      <path d="M740 80 H771" {...line} />
      <path d="M740 196 H771" {...line} />
      <path d="M740 470 H771" {...line} />

      {/* Right column */}
      <Box x={775} y={50} w={240} h={60} title="GPT-6 Luna" lines={["Claude Haiku as fallback"]} />
      <Box x={775} y={166} w={240} h={60} title="Transit MCP server" lines={["places · journeys · departures"]} />
      <path d="M835 226 V252" {...line} />
      <path d="M955 226 V252" {...line} />
      <Box x={775} y={256} w={118} h={60} title="OpenTripPlanner" lines={["national graph"]} size={13} />
      <Box x={898} y={256} w={117} h={60} title="GTFS-RT" lines={["live · alerts"]} size={13} />
      <Box x={775} y={440} w={240} h={60} title="Apple Push" lines={["alerts · Live Activities"]} />

      {/* Push back to the phone */}
      <path d="M895 500 V560 H95 V344" {...dashed} />
      <Label x={560} y={552} anchor="middle">push notifications · Live Activity updates</Label>

      {/* Observability note */}
      <Label x={470} y={478}>Logs and alerts → Cloud Monitoring</Label>
      <Label x={470} y={496}>Infrastructure → Terraform</Label>
    </svg>
  );
}
