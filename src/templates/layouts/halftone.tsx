import { Pattern } from "@/components/pattern";
import type { TemplateDef, TemplateProps } from "../types";
import { Meta, Stage, clamp, fit, fonts } from "./shared";

const PITCH = 26;
const smooth = (t: number) => {
    const x = Math.min(1, Math.max(0, t));
    return x * x * (3 - 2 * x);
};

function Halftone({ data, theme, pattern }: TemplateProps) {
    const dots: { x: number; y: number; r: number; hot: boolean }[] = [];
    const fx = 1040;
    const fy = 340;
    for (let row = 0; row * PITCH < 660; row++) {
        for (let col = 0; col * PITCH < 1300; col++) {
            // offset every other row so the dots sit on a diagonal screen like print
            const x = col * PITCH + (row % 2 ? PITCH / 2 : 0);
            const y = row * PITCH;
            const d = Math.hypot((x - fx) / 1.15, y - fy);
            const f = (1 - smooth(d / 560)) * smooth((x - 720) / 280);
            const r = (PITCH / 2) * 1.02 * Math.pow(f, 0.9);
            if (r > 0.8) dots.push({ x, y, r, hot: y > fy + 40 && f > 0.35 });
        }
    }
    return (
        <Stage theme={theme}>
            <svg width={1280} height={640} style={{ position: "absolute", inset: 0 }}>
                {dots.map((d, i) => (
                    <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={d.hot ? theme.accent2 : theme.accent} />
                ))}
            </svg>
            <Pattern id={pattern} color={theme.fg} />
            <div
                style={{
                    position: "absolute",
                    left: 80,
                    top: 0,
                    bottom: 0,
                    width: 640,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    fontFamily: fonts.display,
                }}
            >
                <div style={{ fontSize: 30, color: theme.muted }}>{data.owner}</div>
                <h1
                    style={{
                        margin: "6px 0 0",
                        fontSize: fit(data.repo, 130, 60, 10),
                        lineHeight: 1,
                        letterSpacing: "-0.045em",
                        fontWeight: 700,
                    }}
                >
                    {data.repo}
                </h1>
                <p style={{ margin: "24px 0 34px", fontSize: 32, lineHeight: 1.35, color: theme.muted, ...clamp(3) }}>
                    {data.description}
                </p>
                <Meta data={data} color={theme.fg} dot={theme.accent} />
            </div>
        </Stage>
    );
}

export const halftone: TemplateDef = { id: "halftone", name: "Halftone", tags: ["print", "dots"], component: Halftone };
