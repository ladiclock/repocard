import type { CSSProperties, ReactNode } from "react";
import { STAGE_H, STAGE_W, type CardData, type Theme } from "../types";

export const fonts = {
    display: "var(--font-space), system-ui, sans-serif",
    mono: "var(--font-mono), ui-monospace, monospace",
    serif: "var(--font-serif), Georgia, serif",
    ui: "var(--font-ui), system-ui, sans-serif",
    /** Archivo, which the app already loads for its own UI. Use with the "wdth" axis for condensed type. */
    condensed: "var(--font-app), 'Arial Narrow', system-ui, sans-serif",
    /** Instrument Serif. Needs the extra font in layout.tsx. */
    gallery: "var(--font-gallery), Georgia, serif",
};

/** The 1280×640 canvas every template renders into. */
export function Stage({ theme, children, style }: { theme: Theme; children: ReactNode; style?: CSSProperties }) {
    return (
        <div
            style={{
                position: "relative",
                width: STAGE_W,
                height: STAGE_H,
                overflow: "hidden",
                background: theme.bg,
                color: theme.fg,
                ...style,
            }}
        >
            {children}
        </div>
    );
}

/** Shrinks a font size as the text gets longer so long repo names still fit. */
export function fit(text: string, max: number, min: number, chars: number) {
    const len = Math.max(text.length, 1);
    return Math.max(min, Math.min(max, Math.round((max * chars) / len)));
}

export function clamp(lines: number): CSSProperties {
    return {
        display: "-webkit-box",
        WebkitLineClamp: lines,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
    };
}

export function formatStars(n: number) {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
    if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
    return String(n);
}

export function StarIcon({ size = 24 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8L12 2.5z" />
        </svg>
    );
}

export function RepoMark({ size = 24 }: { size?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
        >
            <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v15H7.5A2.5 2.5 0 0 0 5 19.5v-15z" />
            <path d="M5 19.5A2.5 2.5 0 0 0 7.5 22H19v-5" />
        </svg>
    );
}

export function Logo({ data, theme, size, radius }: { data: CardData; theme: Theme; size: number; radius?: number }) {
    const r = radius ?? Math.round(size * 0.22);
    if (data.logo) {
        return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
                src={data.logo}
                alt=""
                width={size}
                height={size}
                style={{ width: size, height: size, borderRadius: r, objectFit: "cover" }}
            />
        );
    }
    return (
        <div
            style={{
                width: size,
                height: size,
                borderRadius: r,
                background: theme.accent,
                color: theme.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <RepoMark size={Math.round(size * 0.55)} />
        </div>
    );
}

/** Stars + language row. Renders nothing when neither is set. */
export function Meta({
    data,
    color,
    dot,
    size = 28,
    gap = 36,
    justify = "flex-start",
}: {
    data: CardData;
    color: string;
    dot: string;
    size?: number;
    gap?: number;
    justify?: CSSProperties["justifyContent"];
}) {
    const hasStars = data.stars != null;
    const hasLang = data.language.trim().length > 0;
    if (!hasStars && !hasLang) return null;
    return (
        <div style={{ display: "flex", alignItems: "center", gap, fontSize: size, color, justifyContent: justify }}>
            {hasStars && (
                <span style={{ display: "flex", alignItems: "center", gap: size * 0.3 }}>
                    <StarIcon size={size} />
                    {formatStars(data.stars as number)}
                </span>
            )}
            {hasLang && (
                <span style={{ display: "flex", alignItems: "center", gap: size * 0.35 }}>
                    <span style={{ width: size * 0.5, height: size * 0.5, borderRadius: "50%", background: dot }} />
                    {data.language}
                </span>
            )}
        </div>
    );
}
