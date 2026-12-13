import { Pattern } from "@/components/pattern";
import { rgba } from "../patterns";
import type { TemplateDef, TemplateProps } from "../types";
import { Logo, Meta, Stage, clamp, fit, fonts } from "./shared";

function Rule({ color }: { color: string }) {
    return <div style={{ flex: 1, height: 2, background: color }} />;
}

function Gallery({ data, theme, pattern }: TemplateProps) {
    const line = rgba(theme.fg, 0.28);
    return (
        <Stage
            theme={theme}
            style={{ background: `radial-gradient(ellipse at 50% 120%, ${theme.bg2}, ${theme.bg} 70%)` }}
        >
            <Pattern id={pattern} color={theme.fg} />
            <div style={{ position: "absolute", inset: 28, border: `2px solid ${line}` }} />
            <div style={{ position: "absolute", inset: 38, border: `1px solid ${rgba(theme.fg, 0.14)}` }} />
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    padding: "0 130px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    fontFamily: fonts.gallery,
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 20,
                        width: 760,
                        fontFamily: fonts.ui,
                        fontSize: 24,
                        color: theme.muted,
                    }}
                >
                    <Rule color={line} />
                    <Logo data={data} theme={theme} size={34} radius={0} />
                    <span>{data.owner}</span>
                    <Rule color={line} />
                </div>
                <h1
                    style={{
                        margin: "22px 0 0",
                        fontSize: fit(data.repo, 200, 84, 9),
                        fontWeight: 400,
                        lineHeight: 1,
                        letterSpacing: "-0.025em",
                    }}
                >
                    {data.repo}
                </h1>
                <p
                    style={{
                        margin: "22px 0 36px",
                        maxWidth: 840,
                        fontSize: 42,
                        fontStyle: "italic",
                        lineHeight: 1.25,
                        color: theme.muted,
                        ...clamp(2),
                    }}
                >
                    {data.description}
                </p>
                <div style={{ fontFamily: fonts.ui }}>
                    <Meta data={data} color={theme.fg} dot={theme.accent} size={26} justify="center" />
                </div>
            </div>
        </Stage>
    );
}

export const gallery: TemplateDef = { id: "gallery", name: "Gallery", tags: ["serif", "elegant"], component: Gallery };
