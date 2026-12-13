"use client";

import { fetchRepo, parseRepo } from "@/lib/github";
import { useStore } from "@/lib/store";
import { useState, type SubmitEvent } from "react";

export function RepoInput() {
    const setData = useStore((s) => s.setData);
    const [value, setValue] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function submit(e: SubmitEvent) {
        e.preventDefault();
        setError("");
        const parsed = parseRepo(value);
        if (!parsed) {
            setError("Enter a repo like vercel/next.js, or paste its GitHub URL.");
            return;
        }
        setLoading(true);
        try {
            setData(await fetchRepo(parsed.owner, parsed.repo));
        } catch (err) {
            setError(err instanceof Error ? err.message : "Couldn't load that repository.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={submit} className="w-full max-w-180" aria-busy={loading}>
            <div className="border-ink focus-within:outline-focus bg-field flex flex-col border-2 focus-within:outline-3 sm:flex-row">
                <label htmlFor="repo-url" className="sr-only">
                    GitHub repository
                </label>
                <input
                    id="repo-url"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    placeholder="Paste a GitHub repo URL or owner/name"
                    className="placeholder:text-subtle hover:bg-board min-w-0 flex-1 bg-transparent px-4 py-3 text-base transition-colors outline-none"
                    autoComplete="off"
                    spellCheck={false}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? "repo-error" : undefined}
                />
                <button
                    type="submit"
                    disabled={loading || !value.trim()}
                    className="border-ink bg-ink text-sheet hover:bg-magenta hover:text-on-magenta disabled:hover:bg-ink disabled:hover:text-sheet border-t-2 px-5 py-3 text-sm font-bold transition-colors disabled:opacity-40 sm:border-t-0 sm:border-l-2"
                >
                    {loading ? "Loading…" : "Fill from GitHub"}
                </button>
            </div>
            <p id="repo-error" role="alert" className="text-error min-h-5 pt-2 text-sm font-medium">
                {error}
            </p>
        </form>
    );
}
