import { PatternDef } from "./types";

function rgbOf(hex: string): [number, number, number] {
    const h = hex.replace("#", "");
    const full =
        h.length === 3
            ? h
                  .split("")
                  .map((c) => c + c)
                  .join("")
            : h;
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgba(hex: string, alpha: number) {
    const [r, g, b] = rgbOf(hex);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function noiseUrl(hex: string) {
    const [r, g, b] = rgbOf(hex).map((v) => (v / 255).toFixed(3));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} 0 0 0 0.55 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** A repeating tile drawn as a single stroked SVG path. */
function tile(width: number, height: number, path: string, color: string, alpha: number) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><path d="${path}" fill="none" stroke="${rgba(color, alpha)}" stroke-width="2"/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export const patterns = {
    none: {
        name: "None",
        style: null,
    },
    grid: {
        name: "Grid",
        style: (color) => ({
            backgroundImage: `linear-gradient(${rgba(color, 0.1)} 1px, transparent 1px), linear-gradient(90deg, ${rgba(color, 0.1)} 1px, transparent 1px)`,
            backgroundSize: "56px 56px",
        }),
    },
    dots: {
        name: "Dots",
        style: (color) => ({
            backgroundImage: `radial-gradient(${rgba(color, 0.22)} 2px, transparent 2.5px)`,
            backgroundSize: "36px 36px",
        }),
    },
    lines: {
        name: "Lines",
        style: (color) => ({
            backgroundImage: `repeating-linear-gradient(135deg, ${rgba(color, 0.09)} 0 2px, transparent 2px 30px)`,
        }),
    },
    rings: {
        name: "Rings",
        style: (color) => ({
            backgroundImage: `repeating-radial-gradient(circle at 88% 12%, ${rgba(color, 0.12)} 0 2px, transparent 2px 44px)`,
        }),
    },
    noise: {
        name: "Noise",
        style: (color) => ({
            backgroundImage: noiseUrl(color),
            opacity: 0.35,
        }),
    },
    plus: {
        name: "Plus",
        style: (color) => ({
            backgroundImage: tile(48, 48, "M24 17v14M17 24h14", color, 0.2),
        }),
    },
    checker: {
        name: "Checker",
        style: (color) => ({
            backgroundImage: `conic-gradient(${rgba(color, 0.06)} 25%, transparent 0 50%, ${rgba(color, 0.06)} 0 75%, transparent 0)`,
            backgroundSize: "80px 80px",
        }),
    },
    rays: {
        name: "Rays",
        style: (color) => ({
            backgroundImage: `repeating-conic-gradient(at 88% 12%, ${rgba(color, 0.07)} 0 5deg, transparent 5deg 15deg)`,
        }),
    },
    waves: {
        name: "Waves",
        style: (color) => ({
            backgroundImage: tile(80, 32, "M0 16Q20 4 40 16T80 16", color, 0.14),
        }),
    },
    zigzag: {
        name: "Zigzag",
        style: (color) => ({
            backgroundImage: tile(40, 32, "M0 22L20 10L40 22", color, 0.14),
        }),
    },
    hexagons: {
        name: "Hexagons",
        style: (color) => ({
            backgroundImage: tile(55.43, 96, "M27.71 0L55.43 16V48L27.71 64L0 48V16ZM27.71 64V96", color, 0.12),
        }),
    },
} satisfies Record<string, PatternDef>;
