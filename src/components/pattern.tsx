import { patterns } from "@/templates/patterns";
import { PatternDef, PatternId } from "@/templates/types";

export function Pattern({ id, color }: { id: PatternId; color: string }) {
    const pattern: PatternDef | undefined = patterns[id];
    if (!pattern?.style) return null;

    return <div style={{ position: "absolute", inset: 0, pointerEvents: "none", ...pattern.style(color) }} />;
}
