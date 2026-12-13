import { STAGE_H, STAGE_W } from "@/templates/types";
import UPNG from "upng-js";

const MAX_BYTES = 1_000_000;

export async function limitPng(blob: Blob): Promise<Blob> {
    const bitmap = await createImageBitmap(blob);
    if (blob.size <= MAX_BYTES && bitmap.width === STAGE_W) {
        bitmap.close();
        return blob;
    }

    const canvas = document.createElement("canvas");
    canvas.width = STAGE_W;
    canvas.height = STAGE_H;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Couldn't compress the image.");
    ctx.drawImage(bitmap, 0, 0, STAGE_W, STAGE_H);
    bitmap.close();

    const { data } = ctx.getImageData(0, 0, STAGE_W, STAGE_H);
    const png = UPNG.encode([data.buffer as ArrayBuffer], STAGE_W, STAGE_H, 256);
    return new Blob([png], { type: "image/png" });
}
