import { limitPng } from "@/lib/limit-png";
import { STAGE_H, STAGE_W } from "@/templates/types";
import { toBlob } from "html-to-image";

const options = { width: STAGE_W, height: STAGE_H, pixelRatio: 1, cacheBust: true };

async function stageNode() {
    await document.fonts.ready;
    const node = document.getElementById("export-stage");
    if (!node) throw new Error("Preview isn't ready yet.");
    return node;
}

async function renderPng(limit: boolean) {
    const node = await stageNode();
    const blob = await toBlob(node, options);
    if (!blob) throw new Error("Couldn't render the image.");
    return limit ? limitPng(blob) : blob;
}

export async function downloadPng(filename: string, limit: boolean) {
    const blob = await renderPng(limit);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function copyPng(limit: boolean) {
    await navigator.clipboard.write([new ClipboardItem({ "image/png": renderPng(limit) })]);
}
