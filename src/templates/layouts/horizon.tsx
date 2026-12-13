import { Pattern } from "@/components/pattern";
import { useId } from "react";
import type { TemplateDef, TemplateProps } from "../types";
import { Meta, Stage, clamp, fit, fonts } from "./shared";

const HORIZON = 452;
const SUN = { x: 960, y: 292, r: 214 };

function Horizon({ data, theme, pattern }: TemplateProps) {
    const uid = useId().replace(/:/g, "");
    const rows = Array.from({ length: 9 }, (_, i) => HORIZON + 188 * Math.pow((i + 1) / 9, 2.1));
    const cols = Array.from({ length: 21 }, (_, i) => i - 10);
    // slits get thicker toward the bottom of the sun
    const slits = [
        [352, 3],
        [380, 5],
        [406, 8],
        [428, 11],
        [446, 14],
    ];

    return (
        <Stage theme={theme}>
            <svg width={1280} height={640} style={{ position: "absolute", inset: 0 }}>
                <defs>
                    <linearGradient id={`sky${uid}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor={theme.bg} />
                        <stop offset="1" stopColor={theme.bg2} />
                    </linearGradient>
                    <linearGradient id={`sun${uid}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0.15" stopColor={theme.accent2} />
                        <stop offset="0.9" stopColor={theme.accent} />
                    </linearGradient>
                    <linearGradient id={`floor${uid}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor={theme.bg2} />
                        <stop offset="1" stopColor={theme.bg} />
                    </linearGradient>
                    <clipPath id={`sky-clip${uid}`}>
                        <rect x="0" y="0" width="1280" height={HORIZON} />
                    </clipPath>
                    <mask id={`slits${uid}`}>
                        <rect x="0" y="0" width="1280" height="640" fill="#fff" />
                        {slits.map(([y, h]) => (
                            <rect key={y} x="0" y={y} width="1280" height={h} fill="#000" />
                        ))}
                    </mask>
                </defs>
                <rect width="1280" height="640" fill={`url(#sky${uid})`} />
                <g clipPath={`url(#sky-clip${uid})`}>
                    <circle cx={SUN.x} cy={SUN.y} r={SUN.r + 40} fill={theme.accent} opacity="0.12" />
                    <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill={`url(#sun${uid})`} mask={`url(#slits${uid})`} />
                </g>
                <rect x="0" y={HORIZON} width="1280" height={640 - HORIZON} fill={`url(#floor${uid})`} />
                <g stroke={theme.accent} strokeWidth="2" opacity="0.55">
                    {rows.map((y) => (
                        <line key={y} x1="0" x2="1280" y1={y} y2={y} />
                    ))}
                    {cols.map((j) => (
                        <line key={j} x1={SUN.x + j * 26} y1={HORIZON} x2={SUN.x + j * 190} y2={640} />
                    ))}
                </g>
                <rect x="0" y={HORIZON - 1} width="1280" height="3" fill={theme.accent} />
            </svg>
            <Pattern id={pattern} color={theme.fg} />
            <div
                style={{
                    position: "absolute",
                    left: 80,
                    top: 0,
                    width: 640,
                    height: HORIZON,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    fontFamily: fonts.display,
                }}
            >
                <div style={{ fontSize: 28, color: theme.muted }}>{data.owner}</div>
                <h1
                    style={{
                        margin: "6px 0 0",
                        fontSize: fit(data.repo, 124, 58, 10),
                        lineHeight: 1,
                        letterSpacing: "-0.045em",
                        fontWeight: 700,
                    }}
                >
                    {data.repo}
                </h1>
                <p style={{ margin: "20px 0 28px", fontSize: 30, lineHeight: 1.35, color: theme.muted, ...clamp(3) }}>
                    {data.description}
                </p>
                <Meta data={data} color={theme.fg} dot={theme.accent} size={26} gap={30} />
            </div>
        </Stage>
    );
}

export const horizon: TemplateDef = { id: "horizon", name: "Horizon", tags: ["retro", "gradient"], component: Horizon };
