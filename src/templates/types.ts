import type { CSSProperties, FC } from "react";
import { patterns } from "./patterns";

export const STAGE_W = 1280;
export const STAGE_H = 640;

export type PatternId = keyof typeof patterns;

export type PatternDef = {
    name: string;
    /** Returns the layer's styles, or null to render nothing. */
    style: ((color: string) => CSSProperties) | null;
};

export interface Theme {
    id: string;
    name: string;
    bg: string;
    bg2: string;
    fg: string;
    muted: string;
    accent: string;
    accent2: string;
}

export interface CardData {
    owner: string;
    repo: string;
    description: string;
    stars: number | null;
    language: string;
    logo: string | null;
}

export interface TemplateProps {
    data: CardData;
    theme: Theme;
    pattern: PatternId;
}

export interface TemplateDef {
    id: string;
    name: string;
    tags: string[];
    component: FC<TemplateProps>;
}
