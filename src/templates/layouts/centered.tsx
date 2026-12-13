import { Pattern } from "@/components/pattern";
import { rgba } from "../patterns";
import type { TemplateDef, TemplateProps } from "../types";
import { Logo, Meta, Stage, clamp, fit, fonts } from "./shared";

function Centered({ data, theme, pattern }: TemplateProps) {
    return (
        <Stage
            theme={theme}
            style={{ background: `radial-gradient(ellipse at 50% 0%, ${rgba(theme.accent, 0.35)}, ${theme.bg} 65%)` }}
        >
            <Pattern id={pattern} color={theme.fg} />
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    padding: "0 110px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    fontFamily: fonts.display,
                }}
            >
                <Logo data={data} theme={theme} size={112} radius={28} />
                <div style={{ marginTop: 34, fontSize: 30, color: theme.muted }}>{data.owner}</div>
                <h1
                    style={{
                        margin: "6px 0 0",
                        fontSize: fit(data.repo, 128, 62, 13),
                        lineHeight: 1.05,
                        letterSpacing: "-0.04em",
                        fontWeight: 700,
                    }}
                >
                    {data.repo}
                </h1>
                <p
                    style={{
                        margin: "22px 0 34px",
                        maxWidth: 900,
                        fontSize: 32,
                        lineHeight: 1.4,
                        color: theme.muted,
                        ...clamp(2),
                    }}
                >
                    {data.description}
                </p>
                <Meta data={data} color={theme.fg} dot={theme.accent2} justify="center" />
            </div>
        </Stage>
    );
}

export const centered: TemplateDef = { id: "centered", name: "Centered", tags: ["clean", "logo"], component: Centered };
