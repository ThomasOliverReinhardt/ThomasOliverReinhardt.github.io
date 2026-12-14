interface SwissArmyDiagramProps {
  activeLanes: string[];
}

const LANES = [
  { id: "community", label: "01 Community & IRL", sub: "Discord, TG, 7k+ events", y: 24 },
  { id: "reputation", label: "02 Reputation & ORM", sub: "Reddit, app reviews, S1-S4", y: 80 },
  { id: "product", label: "03 VoC & product", sub: "Figma specs, onboarding, apps", y: 136 },
  { id: "growth", label: "04 Growth & attribution", sub: "UTM 3-layer, PostHog, paid", y: 192 },
  { id: "creative", label: "05 Brand, SEO & video", sub: "OpenAEO, Remotion, agencies", y: 248 },
  { id: "ai", label: "06 AI systems & code", sub: "Mini Apps, bots, MCP", y: 304 },
];

export function SwissArmyDiagram({ activeLanes }: SwissArmyDiagramProps) {
  return (
    <div className="rounded-lg border border-[#2A3036] bg-[#16191D] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between border-b border-[#2A3036] pb-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#A7B0B9]">
          Operating lanes
        </span>
        <span className="font-mono text-[11px] text-[#F07B60]">
          {activeLanes.length === 6 ? "All 6 lanes active" : `${activeLanes.length} primary lanes`}
        </span>
      </div>

      <div className="space-y-2 sm:hidden">
        {LANES.map((lane) => {
          const isActive = activeLanes.includes(lane.id);
          return (
            <div
              key={lane.id}
              className={`rounded border px-3 py-2.5 ${
                isActive
                  ? "border-[#BE381B] bg-[#231B19]"
                  : "border-[#2A3036] bg-[#1B1F24]"
              }`}
            >
              <div className={`text-xs font-semibold ${isActive ? "text-white" : "text-[#A7B0B9]"}`}>
                {lane.label}
              </div>
              <div className={`mt-0.5 font-mono text-[11px] ${isActive ? "text-[#F2A18E]" : "text-[#8B9299]"}`}>
                {lane.sub}
              </div>
            </div>
          );
        })}
      </div>

      <svg
        viewBox="0 0 460 364"
        role="img"
        aria-label="Diagram of Thomas Reinhardt's six connected operating lanes from Community to AI Systems"
        className="hidden w-full sm:block"
      >
        <rect x="14" y="138" width="126" height="88" rx="8" fill="#1E2329" stroke="#363D45" />
        <text x="77" y="172" textAnchor="middle" fill="#F7F5F0" fontSize="13" fontWeight="700">
          OPERATOR
        </text>
        <text x="77" y="191" textAnchor="middle" fill="#A7B0B9" fontSize="10" fontFamily="monospace">
          Strategy → code
        </text>
        <text x="77" y="207" textAnchor="middle" fill="#34D399" fontSize="10" fontFamily="monospace">
          EU + APAC
        </text>

        {LANES.map((lane) => {
          const isActive = activeLanes.includes(lane.id);
          const cy = lane.y + 22;
          return (
            <g key={lane.id}>
              <path
                d={`M 140 182 C 176 182, 178 ${cy}, 212 ${cy}`}
                fill="none"
                stroke={isActive ? "#F07B60" : "#2D333B"}
                strokeWidth={isActive ? 2 : 1.25}
              />
              <circle
                cx="212"
                cy={cy}
                r={isActive ? 4 : 3}
                fill={isActive ? "#F07B60" : "#4A525C"}
              />
              <rect
                x="220"
                y={lane.y}
                width="226"
                height="44"
                rx="6"
                fill={isActive ? "#231B19" : "#1B1F24"}
                stroke={isActive ? "#BE381B" : "#2A3036"}
                strokeWidth={isActive ? 1.5 : 1}
              />
              <text
                x="234"
                y={lane.y + 18}
                fill={isActive ? "#FFFFFF" : "#A7B0B9"}
                fontSize="11.5"
                fontWeight="600"
              >
                {lane.label}
              </text>
              <text
                x="234"
                y={lane.y + 34}
                fill={isActive ? "#F2A18E" : "#8B9299"}
                fontSize="9.5"
                fontFamily="monospace"
              >
                {lane.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function M4ArchitectureSchematic() {
  return (
    <div className="rounded-lg border border-[#2A3036] bg-[#111315] p-4 text-[#F7F5F0]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#2A3036] pb-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[#A7B0B9]">
          Broker system blueprint
        </span>
        <span className="font-mono text-[10px] text-[#34D399]">4,800+ CI tests · 8 locales</span>
      </div>

      <div className="grid gap-2 text-xs sm:hidden">
        <div className="rounded border border-[#30363D] bg-[#191D21] p-3">
          <div className="font-semibold text-white">Telegram hub</div>
          <div className="mt-0.5 font-mono text-[11px] text-[#A7B0B9]">Bot + Mini App (internal rollout)</div>
        </div>
        <div className="rounded border border-[#BE381B] bg-[#1E252B] p-3">
          <div className="font-semibold text-white">Compliance gate</div>
          <div className="mt-0.5 font-mono text-[11px] text-[#F2A18E]">1,800+ texts · CI no-advice check</div>
        </div>
        <div className="rounded border border-[#1C6B52] bg-[#191D21] p-3">
          <div className="font-semibold text-white">Broker ops &amp; rewards</div>
          <div className="mt-0.5 font-mono text-[11px] text-[#6EE7B7]">Account link · Draws · Share cards</div>
        </div>
        <div className="rounded border border-[#30363D] bg-[#191D21] p-3">
          <div className="font-semibold text-white">3-layer attribution &amp; UTM spec</div>
          <div className="mt-0.5 font-mono text-[11px] text-[#A7B0B9]">Paid + web + CRM/TG → one client ID</div>
        </div>
        <div className="rounded border border-[#30363D] bg-[#191D21] p-3">
          <div className="font-semibold text-white">S1-S4 ORM &amp; agency QA</div>
          <div className="mt-0.5 font-mono text-[11px] text-[#A7B0B9]">26-page playbook + GEO audit</div>
        </div>
        <div className="rounded border border-[#30363D] bg-[#191D21] p-3">
          <div className="font-semibold text-white">AI video &amp; 11-lang SEO</div>
          <div className="mt-0.5 font-mono text-[11px] text-[#A7B0B9]">Remotion + ElevenLabs + 2,044 URLs</div>
        </div>
      </div>

      <svg
        viewBox="0 0 420 220"
        role="img"
        aria-label="M4Markets 3-layer attribution, compliance-gated Telegram Mini App, and ORM architecture"
        className="hidden w-full sm:block"
      >
        <rect x="8" y="10" width="124" height="58" rx="6" fill="#191D21" stroke="#30363D" />
        <text x="70" y="33" textAnchor="middle" fill="#F7F5F0" fontSize="11" fontWeight="700">
          Telegram hub
        </text>
        <text x="70" y="50" textAnchor="middle" fill="#A7B0B9" fontSize="9.5" fontFamily="monospace">
          Bot + Mini App
        </text>

        <rect x="148" y="10" width="124" height="58" rx="6" fill="#1E252B" stroke="#F07B60" />
        <text x="210" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
          Compliance gate
        </text>
        <text x="210" y="50" textAnchor="middle" fill="#F2A18E" fontSize="9.5" fontFamily="monospace">
          1,800+ texts
        </text>

        <rect x="288" y="10" width="124" height="58" rx="6" fill="#191D21" stroke="#1C6B52" />
        <text x="350" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
          Broker ops
        </text>
        <text x="350" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="9.5" fontFamily="monospace">
          Link · Draws · Cards
        </text>

        <path d="M132 39 L148 39 M272 39 L288 39" stroke="#8B9299" strokeWidth="1.5" />

        <rect x="8" y="88" width="404" height="54" rx="6" fill="#191D21" stroke="#30363D" />
        <text x="22" y="110" fill="#F7F5F0" fontSize="11" fontWeight="700">
          3-layer attribution &amp; global UTM spec (agreed in principle)
        </text>
        <text x="22" y="128" fill="#A7B0B9" fontSize="9.5" fontFamily="monospace">
          Paid + web + CRM/TG → one client ID
        </text>

        <rect x="8" y="156" width="196" height="52" rx="6" fill="#191D21" stroke="#30363D" />
        <text x="22" y="177" fill="#F7F5F0" fontSize="10.5" fontWeight="600">
          S1-S4 ORM &amp; agency QA
        </text>
        <text x="22" y="194" fill="#A7B0B9" fontSize="9" fontFamily="monospace">
          26-page playbook + GEO audit
        </text>

        <rect x="216" y="156" width="196" height="52" rx="6" fill="#191D21" stroke="#30363D" />
        <text x="230" y="177" fill="#F7F5F0" fontSize="10.5" fontWeight="600">
          AI video &amp; 11-lang SEO
        </text>
        <text x="230" y="194" fill="#A7B0B9" fontSize="9" fontFamily="monospace">
          Remotion + ElevenLabs + 2,044 URLs
        </text>
      </svg>
    </div>
  );
}

export function ProofSchematic({ kind }: { kind: "reddit-mcp" | "orm-s1-s4" }) {
  if (kind === "reddit-mcp") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#111315] p-5 text-[#F7F5F0]">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#A7B0B9]">
          <span>reddit-source-layer · MCP server</span>
          <span className="text-[#34D399]">26k+ citations</span>
        </div>
        <svg viewBox="0 0 360 150" role="img" aria-label="Reddit citation mapper workflow" className="my-2 w-full">
          {[
            { x: 6, title: "01 Ingest", sub: "2,500+ URLs" },
            { x: 96, title: "02 Audit", sub: "90+ topics" },
            { x: 186, title: "03 Gap map", sub: "AI share" },
            { x: 276, title: "04 Review", sub: "Disclosed" },
          ].map((node, i) => (
            <g key={node.title}>
              <rect
                x={node.x}
                y="34"
                width="78"
                height="74"
                rx="6"
                fill="#191D21"
                stroke={i === 3 ? "#1C6B52" : i === 0 ? "#F07B60" : "#30363D"}
              />
              <text x={node.x + 39} y="64" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                {node.title}
              </text>
              <text x={node.x + 39} y="84" textAnchor="middle" fill="#A7B0B9" fontSize="8.5" fontFamily="monospace">
                {node.sub}
              </text>
              {i < 3 ? (
                <path d={`M ${node.x + 78} 71 L ${node.x + 90} 71`} stroke="#8B9299" strokeWidth="1.5" />
              ) : null}
            </g>
          ))}
        </svg>
        <div className="font-mono text-[10px] text-[#A7B0B9]">
          Workflow: citation ingest · thread audit · gap map · human &amp; disclosure review
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#191D21] p-5 text-[#F7F5F0]">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#A7B0B9]">
        <span>ORM governance framework</span>
        <span className="text-[#F07B60]">S1-S4 escalation</span>
      </div>
      <div className="my-2 grid grid-cols-2 gap-2 font-mono text-[10px]">
        <div className="rounded border border-[#F07B60]/70 bg-[#261916] p-2.5">
          <div className="font-bold text-[#F2A18E]">S1 critical risk</div>
          <div className="mt-1 text-[#D1D5DB]">Legal + Exec + PR · Immediate SLA</div>
        </div>
        <div className="rounded border border-[#4B5563] bg-[#1F2429] p-2.5">
          <div className="font-bold text-white">S2 policy / outage</div>
          <div className="mt-1 text-[#A7B0B9]">Support + Comms Lead</div>
        </div>
        <div className="rounded border border-[#30363D] bg-[#15181C] p-2.5">
          <div className="font-bold text-[#D1D5DB]">S3 product friction</div>
          <div className="mt-1 text-[#9CA3AF]">VoC ticket → Product</div>
        </div>
        <div className="rounded border border-[#1C6B52] bg-[#13221D] p-2.5">
          <div className="font-bold text-[#6EE7B7]">S4 routine / positive</div>
          <div className="mt-1 text-[#A7F3D0]">Human reply · Loop closed</div>
        </div>
      </div>
      <div className="font-mono text-[10px] text-[#A7B0B9]">
        Authenticity-only policy · Channel SLAs · Agency QA
      </div>
    </div>
  );
}
