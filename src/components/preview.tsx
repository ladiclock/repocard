"use client";

import { useStore } from "@/lib/store";
import { getTemplate } from "@/templates/registry";
import { getTheme } from "@/templates/themes";
import { STAGE_H, STAGE_W } from "@/templates/types";
import { useEffect, useRef, useState } from "react";
import { Scaled } from "./scaled";

const GAP = 6; // space between the card edge and the start of a crop mark
const LEN = 14; // crop mark length

/** Eight hairlines in the margin around the card, like a printer's trim marks. */
function CropMarks() {
    const line = "absolute bg-ink";
    const out = GAP + LEN;
    return (
        <div aria-hidden className="pointer-events-none absolute inset-0">
            {/* horizontal ticks, left and right of each corner */}
            {[0, 1].map((r) =>
                [0, 1].map((c) => (
                    <span
                        key={`h${r}${c}`}
                        className={line}
                        style={{
                            height: 1,
                            width: LEN,
                            [r ? "bottom" : "top"]: 0,
                            [c ? "right" : "left"]: -out,
                        }}
                    />
                ))
            )}
            {/* vertical ticks, above and below each corner */}
            {[0, 1].map((r) =>
                [0, 1].map((c) => (
                    <span
                        key={`v${r}${c}`}
                        className={line}
                        style={{
                            width: 1,
                            height: LEN,
                            [c ? "right" : "left"]: 0,
                            [r ? "bottom" : "top"]: -out,
                        }}
                    />
                ))
            )}
        </div>
    );
}

export function Preview() {
    const ref = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(0);
    const { data, templateId, themeId, patternId } = useStore();

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    const Template = getTemplate(templateId).component;
    const scale = width ? Math.min(1, width / STAGE_W) : 0.5;
    const shown = STAGE_W * scale;

    return (
        <div className="w-full max-w-330 px-6 py-6">
            <div ref={ref} className="relative mx-auto w-full max-w-7xl">
                <CropMarks />
                <div
                    role="img"
                    aria-label={`Preview of the social preview image for ${data.owner}/${data.repo}: ${data.description}`}
                    className="border-ink border"
                    style={{ width: shown + 2 }}
                >
                    <Scaled scale={scale} id="export-stage">
                        <Template data={data} theme={getTheme(themeId)} pattern={patternId} />
                    </Scaled>
                </div>
            </div>

            {/* Dimension line: the real export size, and how much of it you're seeing. */}
            <div className="mt-9 px-10">
                <div className="text-ink flex items-center text-xs" style={{ width: Math.max(shown - 80, 0) + 2 }}>
                    <span aria-hidden className="bg-ink h-2.5 w-px" />
                    <span aria-hidden className="bg-ink h-px flex-1" />
                    <span className="bg-board px-2 py-0.5 font-semibold tabular-nums">
                        {STAGE_W} × {STAGE_H} px, shown at {Math.round(scale * 100)}%
                    </span>
                    <span aria-hidden className="bg-ink h-px flex-1" />
                    <span aria-hidden className="bg-ink h-2.5 w-px" />
                </div>
            </div>
        </div>
    );
}
