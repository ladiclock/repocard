import { Pattern } from "@/components/pattern";
import type { TemplateDef, TemplateProps } from "../types";
import { Logo, Meta, Stage, clamp, fit, fonts } from "./shared";

function Editorial({ data, theme, pattern }: TemplateProps) {
    return (
        <Stage theme={theme}>
            <Pattern id={pattern} color={theme.fg} />
            <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: 36, background: theme.accent }} />
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    right: 36,
                    padding: "64px 84px 56px",
                    display: "flex",
                    flexDirection: "column",
                    fontFamily: fonts.serif,
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, color: theme.muted }}>
                    <Logo data={data} theme={theme} size={48} radius={12} />
                    {data.owner}
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                    <h1
                        style={{
                            margin: 0,
                            fontSize: fit(data.repo, 150, 64, 11),
                            lineHeight: 0.98,
                            letterSpacing: "-0.035em",
                            fontWeight: 600,
                        }}
                    >
                        {data.repo}
                    </h1>
                    <p
                        style={{
                            margin: "28px 0 0",
                            maxWidth: 880,
                            fontSize: 36,
                            lineHeight: 1.4,
                            color: theme.muted,
                            ...clamp(2),
                        }}
                    >
                        {data.description}
                    </p>
                </div>
                <div style={{ paddingTop: 24, borderTop: `3px solid ${theme.fg}` }}>
                    <Meta data={data} color={theme.fg} dot={theme.accent} size={28} />
                </div>
            </div>
        </Stage>
    );
}

export const editorial: TemplateDef = {
    id: "editorial",
    name: "Editorial",
    tags: ["serif", "classic"],
    component: Editorial,
};
