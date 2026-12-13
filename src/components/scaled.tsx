import type { ReactNode } from "react";
import { STAGE_H, STAGE_W } from "@/templates/types";

/**
 * Shows the real 1280×640 stage scaled down with CSS.
 * The optional `id` goes on an un-transformed inner node so exports are always full size.
 */
export function Scaled({ scale, id, children }: { scale: number; id?: string; children: ReactNode }) {
    return (
        <div style={{ width: STAGE_W * scale, height: STAGE_H * scale, overflow: "hidden" }}>
            <div style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})`, transformOrigin: "top left" }}>
                <div id={id} style={{ width: STAGE_W, height: STAGE_H }}>
                    {children}
                </div>
            </div>
        </div>
    );
}
