import { patterns } from "@/templates/patterns";
import { templates } from "@/templates/registry";
import { themes } from "@/templates/themes";
import type { CardData, PatternId } from "@/templates/types";
import { create } from "zustand";

interface State {
    data: CardData;
    templateId: string;
    themeId: string;
    patternId: PatternId;
    setData: (patch: Partial<CardData>) => void;
    setTemplate: (id: string) => void;
    setTheme: (id: string) => void;
    setPattern: (id: PatternId) => void;
    shuffle: () => void;
}

const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];

export const patternList: { id: PatternId; name: string }[] = (Object.keys(patterns) as PatternId[]).map((id) => ({
    id,
    name: patterns[id].name,
}));

export const useStore = create<State>((set, get) => ({
    data: {
        owner: "acme",
        repo: "hyperlane",
        description: "A fast, typed router for edge runtimes.",
        stars: 2400,
        language: "TypeScript",
        logo: null,
    },
    templateId: templates[0].id,
    themeId: "midnight",
    patternId: "grid",
    setData: (patch) => set((s) => ({ data: { ...s.data, ...patch } })),
    setTemplate: (templateId) => set({ templateId }),
    setTheme: (themeId) => set({ themeId }),
    setPattern: (patternId) => set({ patternId }),
    shuffle: () => {
        const current = get();
        set({
            templateId: pick(templates.filter((t) => t.id !== current.templateId)).id,
            themeId: pick(themes.filter((t) => t.id !== current.themeId)).id,
            patternId: pick(patternList).id,
        });
    },
}));
