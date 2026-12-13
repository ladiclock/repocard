"use client";

import { useStore } from "@/lib/store";
import { templates } from "@/templates/registry";
import { getTheme } from "@/templates/themes";
import { Scaled } from "./scaled";

const THUMB_SCALE = 0.16;

export function Gallery() {
    const { data, templateId, themeId, patternId, setTemplate } = useStore();
    const theme = getTheme(themeId);

    return (
        <nav aria-label="Templates" className="border-ink bg-sheet border-t-4">
            <div className="scroll-thin flex snap-x scroll-pl-3.5 gap-3 overflow-x-auto px-3.5 pt-4 pb-4 sm:scroll-pl-5 sm:px-5">
                {templates.map((t) => {
                    const selected = t.id === templateId;
                    const Template = t.component;
                    return (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => setTemplate(t.id)}
                            aria-pressed={selected}
                            className="hover:bg-board shrink-0 snap-start p-1.5 text-left transition-colors"
                        >
                            {/* Decorative thumbnail: its text would otherwise become the button's name. */}
                            <span
                                aria-hidden="true"
                                className={`block border-2 ${selected ? "picked border-ink" : "border-ink/30"}`}
                            >
                                <Scaled scale={THUMB_SCALE}>
                                    <Template data={data} theme={theme} pattern={patternId} />
                                </Scaled>
                            </span>
                            <span
                                className={`mt-3 inline-block px-1.5 py-0.5 text-sm ${
                                    selected ? "bg-ink text-sheet font-bold" : "text-subtle font-medium"
                                }`}
                            >
                                {t.name}
                            </span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}
