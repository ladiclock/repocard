import type { TemplateDef } from "./types";
import { aurora } from "./layouts/aurora";
import { terminal } from "./layouts/terminal";
import { editorial } from "./layouts/editorial";
import { centered } from "./layouts/centered";
import { blueprint } from "./layouts/blueprint";
import { split } from "./layouts/split";
import { poster } from "./layouts/poster";
import { manifest } from "./layouts/manifest";
import { topo } from "./layouts/topo";
import { horizon } from "./layouts/horizon";
import { swiss } from "./layouts/swiss";
import { halftone } from "./layouts/halftone";
import { marquee } from "./layouts/marquee";
import { gallery } from "./layouts/gallery";

/**
 * To add a template: create a file in ./layouts that exports a TemplateDef,
 * then add it to this list. Nothing else needs to change.
 */
export const templates: TemplateDef[] = [
    aurora,
    terminal,
    editorial,
    centered,
    blueprint,
    split,
    poster,
    manifest,
    topo,
    horizon,
    swiss,
    halftone,
    marquee,
    gallery,
];

export const getTemplate = (id: string): TemplateDef => templates.find((t) => t.id === id) ?? templates[0];
