import type { CardData } from "@/templates/types";

export function parseRepo(input: string): { owner: string; repo: string } | null {
    const m = input
        .trim()
        .match(/^(?:https?:\/\/)?(?:www\.)?(?:github\.com\/)?([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:[/?#].*)?$/i);
    return m ? { owner: m[1], repo: m[2] } : null;
}

export async function fetchRepo(
    owner: string,
    repo: string
): Promise<Pick<CardData, "owner" | "repo" | "description" | "stars" | "language">> {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
        headers: { Accept: "application/vnd.github+json" },
    });
    if (res.status === 404)
        throw new Error("That repository wasn't found. Check the name, or fill in the details by hand.");
    if (res.status === 403)
        throw new Error("GitHub's rate limit was reached. Wait a few minutes, or fill in the details by hand.");
    if (!res.ok) throw new Error("Couldn't reach GitHub. Try again, or fill in the details by hand.");
    const json = await res.json();
    return {
        owner: json.owner?.login ?? owner,
        repo: json.name ?? repo,
        description: json.description ?? "",
        stars: typeof json.stargazers_count === "number" ? json.stargazers_count : null,
        language: json.language ?? "",
    };
}
