import { Pattern } from "@/components/pattern";
import type { TemplateDef, TemplateProps } from "../types";
import { Meta, Stage, clamp, fit, fonts } from "./shared";

function hash(s: string) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

function rand(seed: number) {
    let s = seed;
    return () => {
        s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
        return s / 4294967296;
    };
}

/** A closed, wobbly contour line. The wobble drifts with radius so neighbouring lines flow together like terrain. */
function contour(cx: number, cy: number, r: number, ph: number[], amp: number) {
    const N = 160;
    let d = "";
    for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2;
        const w =
            1 +
            amp *
                (0.55 * Math.sin(2 * a + ph[0] + r * 0.004) +
                    0.3 * Math.sin(3 * a + ph[1] + r * 0.007) +
                    0.18 * Math.sin(5 * a + ph[2] + r * 0.011));
        const x = cx + Math.cos(a) * r * w * 1.3;
        const y = cy + Math.sin(a) * r * w * 0.85;
        d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    return d + "Z";
}

function Topo({ data, theme, pattern }: TemplateProps) {
    // Every repo name grows its own landscape.
    const r = rand(hash(`${data.owner}/${data.repo}`));
    const ph = [r() * 6.28, r() * 6.28, r() * 6.28];
    const cx = 900 + r() * 220;
    const cy = 120 + r() * 200;
    const levels = 20;

    return (
        <Stage theme={theme}>
            <svg width={1280} height={640} style={{ position: "absolute", inset: 0 }}>
                {Array.from({ length: levels }, (_, i) => {
                    const radius = 26 + i * 33;
                    const major = i % 5 === 4;
                    return (
                        <path
                            key={i}
                            d={contour(cx, cy, radius, ph, 0.05 + i * 0.011)}
                            fill="none"
                            stroke={i < 11 ? theme.accent : theme.accent2}
                            strokeWidth={major ? 3.5 : 1.75}
                            opacity={major ? 0.95 : Math.max(0.3, 0.72 - i * 0.02)}
                        />
                    );
                })}
            </svg>
            {/* keeps the text area clean */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(90deg, ${theme.bg} 22%, transparent 62%)`,
                }}
            />
            <Pattern id={pattern} color={theme.fg} />
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    padding: "64px 80px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    fontFamily: fonts.display,
                }}
            >
                <div style={{ fontSize: 30, color: theme.muted }}>{data.owner}</div>
                <h1
                    style={{
                        margin: "6px 0 0",
                        maxWidth: 760,
                        fontSize: fit(data.repo, 136, 64, 12),
                        lineHeight: 1,
                        letterSpacing: "-0.045em",
                        fontWeight: 700,
                    }}
                >
                    {data.repo}
                </h1>
                <p
                    style={{
                        margin: "22px 0 32px",
                        maxWidth: 620,
                        fontSize: 32,
                        lineHeight: 1.35,
                        color: theme.muted,
                        ...clamp(2),
                    }}
                >
                    {data.description}
                </p>
                <Meta data={data} color={theme.fg} dot={theme.accent} />
            </div>
        </Stage>
    );
}

export const topo: TemplateDef = { id: "topo", name: "Topo", tags: ["generative", "unique"], component: Topo };
