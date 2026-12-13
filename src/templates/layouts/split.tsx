import { Pattern } from "@/components/pattern";
import type { TemplateDef, TemplateProps } from "../types";
import { Logo, Meta, Stage, clamp, fit, fonts } from "./shared";

function Split({ data, theme, pattern }: TemplateProps) {
    const initial = (data.repo.trim()[0] ?? "r").toLowerCase();
    return (
        <Stage theme={theme}>
            <Pattern id={pattern} color={theme.fg} />
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    bottom: 0,
                    width: 520,
                    background: theme.accent,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                }}
            >
                {data.logo ? (
                    <Logo data={data} theme={theme} size={260} radius={56} />
                ) : (
                    <span
                        style={{
                            fontFamily: fonts.display,
                            fontSize: 560,
                            fontWeight: 700,
                            lineHeight: 1,
                            color: theme.bg,
                            opacity: 0.9,
                            letterSpacing: "-0.06em",
                            marginTop: -40,
                        }}
                    >
                        {initial}
                    </span>
                )}
            </div>
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 520,
                    padding: "0 72px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    fontFamily: fonts.display,
                }}
            >
                <div style={{ fontSize: 28, color: theme.muted }}>{data.owner}</div>
                <h1
                    style={{
                        margin: "8px 0 0",
                        fontSize: fit(data.repo, 104, 48, 10),
                        lineHeight: 1.02,
                        letterSpacing: "-0.04em",
                        fontWeight: 700,
                    }}
                >
                    {data.repo}
                </h1>
                <p style={{ margin: "24px 0 36px", fontSize: 30, lineHeight: 1.4, color: theme.muted, ...clamp(3) }}>
                    {data.description}
                </p>
                <Meta data={data} color={theme.fg} dot={theme.accent} size={26} gap={30} />
            </div>
        </Stage>
    );
}

export const split: TemplateDef = { id: "split", name: "Split", tags: ["bold", "logo"], component: Split };
