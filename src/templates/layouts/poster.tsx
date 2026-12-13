import { Pattern } from "@/components/pattern";
import type { TemplateDef, TemplateProps } from "../types";
import { Meta, Stage, clamp, fit, fonts } from "./shared";

function Poster({ data, theme, pattern }: TemplateProps) {
    const ink = theme.bg;
    return (
        <Stage theme={theme} style={{ background: theme.accent, color: ink }}>
            <Pattern id={pattern} color={ink} />
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    padding: "56px 76px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    fontFamily: fonts.display,
                }}
            >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 30 }}>
                    <span>{data.owner}</span>
                    <Meta data={data} color={ink} dot={ink} size={28} gap={28} />
                </div>
                <h1
                    style={{
                        margin: 0,
                        fontSize: fit(data.repo, 250, 96, 7),
                        lineHeight: 0.9,
                        letterSpacing: "-0.06em",
                        fontWeight: 700,
                    }}
                >
                    {data.repo}
                </h1>
                <p style={{ margin: 0, maxWidth: 940, fontSize: 32, lineHeight: 1.35, ...clamp(2) }}>
                    {data.description}
                </p>
            </div>
        </Stage>
    );
}

export const poster: TemplateDef = { id: "poster", name: "Poster", tags: ["bold", "type"], component: Poster };
