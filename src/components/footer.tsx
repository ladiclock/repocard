import Image from "next/image";
import type { ReactNode } from "react";

const REPO = "https://github.com/ladiclock/repocard";

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group focus-visible:outline-ink relative -mx-1 inline-flex min-h-11 items-center px-1 font-semibold underline decoration-transparent decoration-2 underline-offset-4 after:absolute after:bottom-1.5 after:left-1 after:h-0.5 after:w-0 after:bg-current after:transition-all after:duration-300 after:ease-out hover:after:w-[calc(100%-0.5rem)] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:after:transition-none"
        >
            {children}
            <span className="sr-only"> (opens in a new tab)</span>
        </a>
    );
}

export function Footer() {
    return (
        <footer className="border-ink bg-sheet border-t-4 px-4 py-3 sm:px-6">
            <div className="grid gap-x-10 gap-y-2 md:grid-cols-[1fr_auto_auto] md:items-center">
                <p className="flex items-center gap-2.5 font-bold md:col-start-1 md:row-start-1">
                    <Image
                        src="/ladiclock-symbol.svg"
                        alt="Ladiclock Symbol"
                        width={22}
                        height={22}
                        className="size-5.5 shrink-0"
                    />
                    <span>
                        open source by <ExternalLink href="https://ladiclock.com">Ladiclock</ExternalLink>
                    </span>
                </p>

                <nav aria-label="Footer" className="md:col-start-2 md:row-span-2 md:row-start-1">
                    <ul className="flex flex-wrap gap-x-8 text-sm">
                        <li>
                            <ExternalLink href="https://github.com/ladiclock">GitHub</ExternalLink>
                        </li>
                        <li>
                            <ExternalLink href={REPO}>Source code</ExternalLink>
                        </li>
                        <li>
                            <ExternalLink href={`${REPO}/blob/main/LICENSE`}>License</ExternalLink>
                        </li>
                    </ul>
                </nav>

                <p className="text-subtle text-sm md:col-start-1 md:row-start-2">
                    © 2026 Ladiclock. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
