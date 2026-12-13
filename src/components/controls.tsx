"use client";

import { useStore } from "@/lib/store";
import { patterns } from "@/templates/patterns";
import { themes } from "@/templates/themes";
import { PatternId } from "@/templates/types";
import { useState, type ChangeEvent, type ReactNode } from "react";

export const patternList: { id: PatternId; name: string }[] = (Object.keys(patterns) as PatternId[]).map((id) => ({
    id,
    name: patterns[id].name,
}));

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
    return (
        <div className="min-w-0 space-y-1.5">
            <label htmlFor={htmlFor} className="block text-[13px] font-bold">
                {label}
            </label>
            {children}
        </div>
    );
}

function Section({
    id,
    title,
    className = "",
    children,
}: {
    id: string;
    title: string;
    className?: string;
    children: ReactNode;
}) {
    return (
        <section aria-labelledby={id} className={`space-y-4 ${className}`}>
            <h2 id={id} className="display border-ink border-b-2 pb-1.5 text-[22px] leading-none">
                {title}
            </h2>
            {children}
        </section>
    );
}

type Tab = "details" | "style";

export function Controls() {
    const { data, setData, themeId, setTheme, patternId, setPattern } = useStore();
    const [tab, setTab] = useState<Tab>("details");

    function onLogo(e: ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setData({ logo: String(reader.result) });
        reader.readAsDataURL(file);
        e.target.value = "";
    }

    const tabs: { id: Tab; name: string }[] = [
        { id: "details", name: "Details" },
        { id: "style", name: "Style" },
    ];

    return (
        <aside className="scroll-thin border-ink bg-sheet border-t-4 lg:h-full lg:overflow-y-auto lg:border-t-0 lg:border-l-4">
            {/* Phones show one group at a time; large screens show both. */}
            <div role="group" aria-label="Settings group" className="border-ink grid grid-cols-2 border-b-2 lg:hidden">
                {tabs.map((t) => (
                    <button
                        key={t.id}
                        type="button"
                        aria-pressed={tab === t.id}
                        onClick={() => setTab(t.id)}
                        className={`display min-h-12 py-3 text-xl leading-none transition-colors focus-visible:outline-offset-[-3px] ${
                            tab === t.id ? "bg-ink text-sheet" : "bg-sheet text-ink hover:bg-board"
                        } ${t.id === "details" ? "border-ink border-r-2" : ""}`}
                    >
                        {t.name}
                    </button>
                ))}
            </div>

            <div className="space-y-8 p-4 sm:p-6 lg:p-6">
                <Section id="panel-details" title="Details" className={tab === "details" ? "" : "hidden lg:block"}>
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                            <Field label="Owner" htmlFor="owner">
                                <input
                                    id="owner"
                                    className="field"
                                    value={data.owner}
                                    onChange={(e) => setData({ owner: e.target.value })}
                                />
                            </Field>
                            <Field label="Repository" htmlFor="repo">
                                <input
                                    id="repo"
                                    className="field"
                                    value={data.repo}
                                    onChange={(e) => setData({ repo: e.target.value })}
                                />
                            </Field>
                        </div>
                        <Field label="Description" htmlFor="description">
                            <textarea
                                id="description"
                                rows={3}
                                className="field resize-none"
                                value={data.description}
                                onChange={(e) => setData({ description: e.target.value })}
                            />
                        </Field>
                        <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                            <Field label="Stars" htmlFor="stars">
                                <input
                                    id="stars"
                                    type="number"
                                    min={0}
                                    inputMode="numeric"
                                    className="field"
                                    value={data.stars ?? ""}
                                    onChange={(e) =>
                                        setData({ stars: e.target.value === "" ? null : Number(e.target.value) })
                                    }
                                />
                            </Field>
                            <Field label="Language" htmlFor="language">
                                <input
                                    id="language"
                                    className="field"
                                    value={data.language}
                                    onChange={(e) => setData({ language: e.target.value })}
                                />
                            </Field>
                        </div>
                        <div className="space-y-1.5">
                            <span className="block text-[13px] font-bold">Logo</span>
                            <div className="flex flex-wrap items-center gap-2">
                                <label className="border-ink hover:bg-ink hover:text-sheet focus-within:outline-focus bg-field inline-flex min-h-11 cursor-pointer items-center border-2 px-4 text-sm font-bold transition-colors focus-within:outline-3 focus-within:outline-offset-2">
                                    {data.logo ? "Replace image" : "Upload image"}
                                    <input type="file" accept="image/*" className="sr-only" onChange={onLogo} />
                                </label>
                                {data.logo && (
                                    <button
                                        type="button"
                                        onClick={() => setData({ logo: null })}
                                        className="hover:bg-ink hover:text-sheet min-h-11 px-3 text-sm font-semibold underline decoration-2 underline-offset-4"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </Section>

                <div id="panel-style" className={`space-y-8 ${tab === "style" ? "" : "hidden lg:block"}`}>
                    <Section id="heading-colors" title="Colors">
                        <div className="-m-1.5 grid grid-cols-4 gap-0 min-[480px]:grid-cols-6 lg:grid-cols-4">
                            {themes.map((t) => (
                                <button
                                    key={t.id}
                                    type="button"
                                    onClick={() => setTheme(t.id)}
                                    aria-pressed={t.id === themeId}
                                    className="hover:bg-board min-w-0 p-1.5 text-left transition-colors"
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`border-ink block h-11 border-2 ${t.id === themeId ? "picked" : ""}`}
                                        style={{
                                            background: `linear-gradient(135deg, ${t.bg} 0 50%, ${t.accent} 50% 100%)`,
                                        }}
                                    />
                                    <span
                                        className={`mt-1.5 block truncate text-xs ${t.id === themeId ? "font-bold" : "text-subtle"}`}
                                    >
                                        {t.name}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </Section>

                    <Section id="heading-background" title="Background">
                        <div className="border-ink grid grid-cols-3 border-2 min-[480px]:grid-cols-6 lg:grid-cols-3">
                            {patternList.map((p) => (
                                <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => setPattern(p.id)}
                                    aria-pressed={p.id === patternId}
                                    className={`border-ink -m-px min-h-11 border px-2 py-3 text-sm font-bold transition-colors focus-visible:outline-offset-[-3px] ${
                                        p.id === patternId ? "bg-ink text-sheet" : "hover:bg-board bg-field"
                                    }`}
                                >
                                    {p.name}
                                </button>
                            ))}
                        </div>
                    </Section>
                </div>
            </div>
        </aside>
    );
}
