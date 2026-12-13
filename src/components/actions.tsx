"use client";

import { copyPng, downloadPng } from "@/lib/export";
import { useStore } from "@/lib/store";
import { useState } from "react";

export function Actions() {
    const { data, shuffle } = useStore();
    const [status, setStatus] = useState("");
    const [busy, setBusy] = useState(false);
    const [limit, setLimit] = useState(true);

    async function run(label: string, fn: () => Promise<void>) {
        setBusy(true);
        setStatus("");
        try {
            await fn();
            setStatus(label);
        } catch (err) {
            setStatus(err instanceof Error ? err.message : "Something went wrong.");
        } finally {
            setBusy(false);
        }
    }

    const base =
        "border-2 border-ink px-4 py-3 text-sm font-bold transition-colors disabled:opacity-50 focus-visible:outline-offset-[-3px]";
    const quiet = `${base} bg-sheet hover:bg-ink hover:text-sheet`;

    return (
        <div className="border-ink bg-sheet fixed inset-x-0 bottom-0 z-20 border-t-4 px-3 pt-2 pb-3 lg:static lg:z-auto lg:w-full lg:max-w-[720px] lg:border-0 lg:bg-transparent lg:p-0 lg:pb-2">
            {/* The hint is plain text; only the result of an action is announced. */}
            <div className="min-h-5 pb-2 text-xs font-medium lg:text-center lg:text-sm">
                {!status && <p>Exports as a 1280 × 640 PNG. Upload it under Settings, Social preview.</p>}
                <p role="status" aria-live="polite">
                    {status}
                </p>
            </div>
            <label className="flex min-h-9 cursor-pointer items-center gap-2 pb-2 text-sm font-semibold lg:justify-center">
                <span className="relative inline-flex size-4 shrink-0">
                    <input
                        type="checkbox"
                        checked={limit}
                        onChange={(e) => setLimit(e.target.checked)}
                        className="peer border-ink bg-field checked:bg-magenta size-4 cursor-pointer appearance-none rounded-none border-2"
                    />
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="text-on-magenta pointer-events-none absolute inset-0 hidden size-4 peer-checked:block"
                    >
                        <path
                            d="M3.5 8.5l3 3 6-7"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="square"
                        />
                    </svg>
                </span>
                Keep under 1 MB (GitHub&apos;s limit)
            </label>
            <div className="flex gap-2 lg:justify-center">
                <button type="button" onClick={shuffle} className={quiet}>
                    Shuffle<span className="hidden sm:inline"> style</span>
                </button>
                <button
                    type="button"
                    disabled={busy}
                    onClick={() => run("Image copied", () => copyPng(limit))}
                    className={quiet}
                >
                    Copy<span className="hidden sm:inline"> image</span>
                </button>
                <button
                    type="button"
                    disabled={busy}
                    onClick={() =>
                        run("Downloaded", () => downloadPng(`${data.repo || "repo"}-social-preview.png`, limit))
                    }
                    className={`${base} bg-magenta text-on-magenta hover:bg-ink hover:text-sheet flex-1 lg:flex-none`}
                >
                    Download PNG
                </button>
            </div>
        </div>
    );
}
