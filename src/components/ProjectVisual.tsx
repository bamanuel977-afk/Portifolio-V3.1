import { ProjectVisualId } from '../data/projects';

interface ProjectVisualProps {
  visualId: ProjectVisualId;
  title: string;
}

/**
 * Clean monochrome + acid-lemon conceptual architecture diagrams for each project.
 * Accurately represents software architecture and concepts without fabricating screenshots.
 */
export function ProjectVisual({ visualId, title }: ProjectVisualProps) {
  return (
    <div
      className="relative w-full aspect-[16/10] bg-[#080808] overflow-hidden flex items-center justify-center"
      aria-label={`${title} conceptual diagram`}
    >
      {/* Subtle architectural coordinate grid */}
      <svg
        viewBox="0 0 400 250"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${visualId}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              stroke="#1A1A1A"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="400" height="250" fill={`url(#grid-${visualId})`} />

        {visualId === 'jarvis' && (
          <g>
            {/* Voice acoustic bars + cloud/local neural routing */}
            <circle cx="200" cy="125" r="56" stroke="#292929" strokeWidth="1.2" />
            <circle cx="200" cy="125" r="34" stroke="#D7FF00" strokeOpacity="0.4" strokeWidth="1" />
            {[
              { x: 164, h: 18 },
              { x: 176, h: 36 },
              { x: 188, h: 52 },
              { x: 200, h: 66 },
              { x: 212, h: 48 },
              { x: 224, h: 30 },
              { x: 236, h: 16 },
            ].map((bar, idx) => (
              <rect
                key={idx}
                x={bar.x - 2.5}
                y={125 - bar.h / 2}
                width="5"
                height={bar.h}
                rx="2.5"
                fill={idx === 3 ? '#D7FF00' : '#FFFFFF'}
                fillOpacity={idx === 3 ? 1 : 0.72}
              />
            ))}
            <line x1="88" y1="125" x2="144" y2="125" stroke="#292929" strokeWidth="1.2" />
            <line x1="256" y1="125" x2="312" y2="125" stroke="#292929" strokeWidth="1.2" />
            <circle cx="84" cy="125" r="6" fill="#101010" stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx="316" cy="125" r="6" fill="#101010" stroke="#D7FF00" strokeWidth="1.5" />
            <text x="58" y="150" fill="#A3A3A3" fontSize="9" fontFamily="JetBrains Mono, monospace">
              OLLAMA
            </text>
            <text x="302" y="150" fill="#D7FF00" fontSize="9" fontFamily="JetBrains Mono, monospace">
              GROQ
            </text>
          </g>
        )}

        {visualId === 'parttrace' && (
          <g>
            {/* Precision optical framing corners + mechanical gear ring */}
            <path d="M115 62H95V82" stroke="#D7FF00" strokeWidth="1.6" />
            <path d="M285 62H305V82" stroke="#D7FF00" strokeWidth="1.6" />
            <path d="M115 188H95V168" stroke="#D7FF00" strokeWidth="1.6" />
            <path d="M285 188H305V168" stroke="#D7FF00" strokeWidth="1.6" />
            <circle cx="200" cy="125" r="46" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.4" strokeDasharray="8 6" />
            <circle cx="200" cy="125" r="24" stroke="#A3A3A3" strokeWidth="1.2" />
            <circle cx="200" cy="125" r="6" fill="#D7FF00" />
            <line x1="130" y1="125" x2="270" y2="125" stroke="#D7FF00" strokeOpacity="0.45" strokeWidth="1" />
            <text x="155" y="206" fill="#A3A3A3" fontSize="9" fontFamily="JetBrains Mono, monospace">
              OPTICAL PART MATCH
            </text>
          </g>
        )}

        {visualId === 'exam-bot' && (
          <g>
            {/* Structured quiz poll flow */}
            <rect x="96" y="48" width="208" height="154" rx="10" fill="#101010" stroke="#292929" strokeWidth="1.2" />
            <rect x="116" y="68" width="110" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.85" />
            <rect x="116" y="92" width="168" height="22" rx="5" fill="#000000" stroke="#292929" />
            <rect x="116" y="122" width="168" height="22" rx="5" fill="#D7FF00" fillOpacity="0.14" stroke="#D7FF00" />
            <rect x="116" y="152" width="168" height="22" rx="5" fill="#000000" stroke="#292929" />
            <circle cx="130" cy="133" r="4" fill="#D7FF00" />
            <rect x="142" y="130" width="84" height="6" rx="3" fill="#D7FF00" />
            <rect x="126" y="100" width="76" height="6" rx="3" fill="#A3A3A3" fillOpacity="0.6" />
            <rect x="126" y="160" width="64" height="6" rx="3" fill="#A3A3A3" fillOpacity="0.6" />
          </g>
        )}

        {visualId === 'qelvi' && (
          <g>
            {/* Connected community graph nodes */}
            <line x1="120" y1="88" x2="200" y2="125" stroke="#292929" strokeWidth="1.4" />
            <line x1="280" y1="88" x2="200" y2="125" stroke="#292929" strokeWidth="1.4" />
            <line x1="138" y1="176" x2="200" y2="125" stroke="#292929" strokeWidth="1.4" />
            <line x1="262" y1="176" x2="200" y2="125" stroke="#292929" strokeWidth="1.4" />
            <line x1="120" y1="88" x2="280" y2="88" stroke="#292929" strokeDasharray="4 4" />
            <circle cx="200" cy="125" r="22" fill="#101010" stroke="#D7FF00" strokeWidth="1.6" />
            <circle cx="200" cy="125" r="6" fill="#D7FF00" />
            <circle cx="120" cy="88" r="12" fill="#101010" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="280" cy="88" r="12" fill="#101010" stroke="#FFFFFF" strokeWidth="1.2" />
            <circle cx="138" cy="176" r="10" fill="#101010" stroke="#A3A3A3" strokeWidth="1.2" />
            <circle cx="262" cy="176" r="10" fill="#101010" stroke="#A3A3A3" strokeWidth="1.2" />
          </g>
        )}

        {visualId === 'nexora' && (
          <g>
            {/* Minimalist WinUI desktop window schematic */}
            <rect x="76" y="44" width="248" height="162" rx="10" fill="#101010" stroke="#292929" strokeWidth="1.2" />
            <line x1="76" y1="70" x2="324" y2="70" stroke="#292929" />
            <line x1="140" y1="70" x2="140" y2="206" stroke="#292929" />
            <circle cx="92" cy="57" r="3" fill="#A3A3A3" />
            <circle cx="104" cy="57" r="3" fill="#A3A3A3" />
            <circle cx="116" cy="57" r="3" fill="#D7FF00" />
            <rect x="90" y="86" width="36" height="6" rx="3" fill="#D7FF00" />
            <rect x="90" y="102" width="32" height="5" rx="2.5" fill="#292929" />
            <rect x="90" y="116" width="28" height="5" rx="2.5" fill="#292929" />
            <rect x="158" y="88" width="144" height="32" rx="6" fill="#000000" stroke="#292929" />
            <rect x="158" y="132" width="66" height="56" rx="6" fill="#000000" stroke="#292929" />
            <rect x="236" y="132" width="66" height="56" rx="6" fill="#000000" stroke="#D7FF00" strokeOpacity="0.6" />
            <path d="M248 172L262 156L274 164L290 146" stroke="#D7FF00" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {visualId === 'calcverse' && (
          <g>
            {/* Precision Android calculator wireframe */}
            <rect x="136" y="34" width="128" height="182" rx="14" fill="#101010" stroke="#292929" strokeWidth="1.4" />
            <rect x="150" y="50" width="100" height="38" rx="6" fill="#000000" stroke="#292929" />
            <text x="196" y="75" fill="#FFFFFF" fontSize="14" fontFamily="JetBrains Mono, monospace">
              42.0
            </text>
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3].map((col) => {
                const isEquals = row === 3 && col === 3;
                return (
                  <rect
                    key={`${row}-${col}`}
                    x={152 + col * 25}
                    y={102 + row * 25}
                    width="19"
                    height="19"
                    rx="4"
                    fill={isEquals ? '#D7FF00' : '#000000'}
                    stroke={isEquals ? '#D7FF00' : '#292929'}
                  />
                );
              }),
            )}
          </g>
        )}
      </svg>
    </div>
  );
}
