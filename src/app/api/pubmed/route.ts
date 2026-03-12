import { NextRequest, NextResponse } from "next/server";

const CROSSREF_BASE = "https://api.crossref.org/works";

export interface ResearchArticle {
    doi: string;
    title: string;
    authors: string[];
    journal: string;
    year: string;
    type: string;
    url: string;
}

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q") ?? "lung sounds auscultation";
    const limit = Math.min(Number(searchParams.get("limit") ?? "12"), 20);

    try {
        // เรียก CrossRef REST API — internal REST call ที่ 1
        const url =
            `${CROSSREF_BASE}?query=${encodeURIComponent(query)}` +
            `&rows=${limit}` +
            `&select=DOI,title,author,container-title,published,type` +
            `&mailto=lung-sounds-tutor@app.com`;

        const res = await fetch(url, { cache: "no-store" });

        if (!res.ok) {
            return NextResponse.json(
                { error: "ไม่สามารถค้นหาบทความวิจัยได้" },
                { status: 502 }
            );
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const data: any = await res.json();
        const items: any[] = data?.message?.items ?? []; // eslint-disable-line @typescript-eslint/no-explicit-any

        const articles: ResearchArticle[] = items
            .map((item) => {
                const titleArr: string[] = item.title ?? [];
                const authorsArr = (item.author ?? []).map(
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    (a: any) => `${a.given ?? ""} ${a.family ?? ""}`.trim()
                );
                const journal: string =
                    item["container-title"]?.[0] ?? "Unknown Journal";
                const yearParts = item.published?.["date-parts"]?.[0] ?? [];
                const year: string = yearParts[0]?.toString() ?? "—";
                const doi: string = item.DOI ?? "";
                const type: string = item.type ?? "journal-article";

                return {
                    doi,
                    title: titleArr[0] ?? "ไม่มีชื่อบทความ",
                    authors: authorsArr.slice(0, 5),
                    journal,
                    year,
                    type,
                    url: doi ? `https://doi.org/${doi}` : "#",
                };
            })
            .filter((a) => a.title !== "ไม่มีชื่อบทความ");

        return NextResponse.json({
            success: true,
            query,
            count: articles.length,
            fetchedAt: new Date().toISOString(),
            data: articles,
        });
    } catch (err) {
        console.error("[pubmed] error:", err);
        return NextResponse.json(
            { error: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์" },
            { status: 500 }
        );
    }
}
