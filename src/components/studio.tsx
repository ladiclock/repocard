"use client";

import { Actions } from "./actions";
import { Controls } from "./controls";
import { Footer } from "./footer";
import { Gallery } from "./gallery";
import { Preview } from "./preview";
import { RepoInput } from "./repo-input";

function Logo() {
    return (
        <svg aria-hidden="true" viewBox="0 0 28 28" className="size-7 shrink-0" style={{ isolation: "isolate" }}>
            <rect width="20" height="20" className="fill-cyan" />
            <rect x="8" y="8" width="20" height="20" className="fill-magenta" style={{ mixBlendMode: "multiply" }} />
        </svg>
    );
}

export function Studio() {
    return (
        <div className="flex min-h-dvh flex-col pb-28 lg:h-dvh lg:pb-0">
            <a
                href="#editor"
                className="bg-ink text-sheet sr-only z-50 px-4 py-3 text-sm font-bold focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
            >
                Skip to the editor
            </a>

            <header className="border-ink bg-sheet flex items-center justify-between gap-4 border-b-4 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3">
                    <Logo />
                    <h1 className="display text-[28px] leading-none">Repocard</h1>
                </div>
                <p className="text-subtle hidden text-sm md:block">Social preview images for GitHub repositories</p>
            </header>

            {/* On small screens `main` dissolves so preview, templates and controls can be ordered freely. */}
            <main role="main" className="contents lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,1fr)_360px]">
                <section
                    id="editor"
                    tabIndex={-1}
                    aria-label="Preview and export"
                    className="mat scroll-thin order-1 flex min-h-0 flex-col items-center gap-5 px-2 pt-5 pb-6 sm:px-6 lg:order-0 lg:overflow-y-auto lg:px-10 lg:pt-8"
                >
                    <RepoInput />
                    <Preview />
                    <Actions />
                </section>
                <div className="order-3 lg:order-0 lg:min-h-0 lg:overflow-hidden">
                    <Controls />
                </div>
            </main>

            <div className="order-2 lg:order-0">
                <Gallery />
            </div>

            <div className="order-4 lg:order-0">
                <Footer />
            </div>
        </div>
    );
}
