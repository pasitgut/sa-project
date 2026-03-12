"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import {
    BookOpen,
    Search,
    RefreshCw,
    ExternalLink,
    Loader2,
    ArrowLeft,
    Clock,
    User,
    AlertTriangle,
    FileText,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface Article {
    pmid: string;
    title: string;
    authors: string[];
    journal: string;
    year: string;
    volume: string;
    issue: string;
    pages: string;
    abstract: string;
    url: string;
}

interface ApiResponse {
    success: boolean;
    query: string;
    count: number;
    fetchedAt: string;
    data: Article[];
    error?: string;
}

const PRESET_QUERIES = [
    { label: "เสียงปอด", value: "lung sounds auscultation" },
    { label: "Wheeze", value: "wheeze respiratory" },
    { label: "Crackle", value: "crackle lung sound" },
    { label: "ปอดบวม", value: "pneumonia diagnosis" },
    { label: "หอบหืด", value: "asthma breath sounds" },
    { label: "COPD", value: "COPD lung auscultation" },
];

function formatTime(iso: string) {
    try {
        return new Date(iso).toLocaleString("th-TH", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit",
        });
    } catch {
        return "—";
    }
}

export default function PubMedPage() {
    const [data, setData] = useState<ApiResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [query, setQuery] = useState("lung sounds auscultation");
    const [inputValue, setInputValue] = useState("lung sounds auscultation");
    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const fetchData = useCallback(async (q: string) => {
        setLoading(true);
        setError(null);
        try {
            // เรียก internal REST service ที่ /api/pubmed
            const res = await fetch(
                `/api/pubmed?q=${encodeURIComponent(q)}&limit=12`
            );
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const json: ApiResponse = await res.json();
            if (!json.success) throw new Error(json.error ?? "Unknown error");
            setData(json);
        } catch (e) {
            console.error(e);
            setError("ไม่สามารถโหลดบทความวิจัยได้ กรุณาลองใหม่อีกครั้ง");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData(query);
    }, [query, fetchData]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim()) {
            setQuery(inputValue.trim());
        }
    };

    const handleInputChange = (val: string) => {
        setInputValue(val);
        if (debounceRef.current) clearTimeout(debounceRef.current);
    };

    const handlePreset = (val: string) => {
        setInputValue(val);
        setQuery(val);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/" className="flex items-center gap-2">
                            <Image
                                src="/assets/logolung.png"
                                alt="logo"
                                width={140}
                                height={48}
                                className="object-contain h-11 w-auto"
                                priority
                            />
                        </Link>
                        <div className="hidden sm:block h-6 w-px bg-gray-300" />
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-gradient-to-r from-[#008CC9] to-[#006E90] px-3 py-1 rounded-full">
                            <BookOpen className="w-3.5 h-3.5" />
                            งานวิจัย
                        </span>
                    </div>
                    <Link
                        href="/"
                        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span className="hidden sm:inline">กลับหน้าหลัก</span>
                    </Link>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Page Title */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <BookOpen className="w-7 h-7 text-[#008CC9]" />
                        บทความวิจัยทางการแพทย์
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">
                        ค้นหางานวิจัยด้านเสียงปอดและโรคระบบทางเดินหายใจจาก{" "}
                        <a
                            href="https://pubmed.ncbi.nlm.nih.gov"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#008CC9] hover:underline"
                        >
                            PubMed (NCBI)
                        </a>
                    </p>
                </div>

                {/* Search Bar */}
                <div className="bg-white/80 backdrop-blur-md rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
                    <form onSubmit={handleSearch} className="flex gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => handleInputChange(e.target.value)}
                                placeholder="ค้นหาหัวข้อวิจัย เช่น lung sounds, COPD, asthma..."
                                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#008CC9]/30 focus:border-[#008CC9] text-sm transition-all"
                            />
                        </div>
                        <button
                            type="submit"
                            className="px-5 py-2.5 bg-gradient-to-r from-[#008CC9] to-[#006E90] text-white text-sm font-medium rounded-xl hover:shadow-lg hover:shadow-blue-200 transition-all flex items-center gap-2"
                        >
                            <Search className="w-4 h-4" />
                            <span className="hidden sm:inline">ค้นหา</span>
                        </button>
                    </form>

                    {/* Preset Chips */}
                    <div className="flex flex-wrap gap-2 mt-3">
                        <span className="text-xs text-gray-400 self-center">ค้นหาด่วน:</span>
                        {PRESET_QUERIES.map((p) => (
                            <button
                                key={p.value}
                                onClick={() => handlePreset(p.value)}
                                className={`text-xs px-3 py-1 rounded-full border transition-all ${query === p.value
                                    ? "bg-[#008CC9] text-white border-[#008CC9]"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-[#008CC9] hover:text-[#008CC9]"
                                    }`}
                            >
                                {p.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results Header */}
                {data && !loading && (
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-sm text-gray-500">
                            ผลการค้นหา{" "}
                            <span className="font-medium text-gray-700">
                                &quot;{data.query}&quot;
                            </span>{" "}
                            — พบ{" "}
                            <span className="font-semibold text-[#008CC9]">{data.count}</span>{" "}
                            บทความ
                        </p>
                        {data.fetchedAt && (
                            <p className="text-xs text-gray-400 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatTime(data.fetchedAt)}
                            </p>
                        )}
                    </div>
                )}

                {/* Loading */}
                {loading && (
                    <div className="flex flex-col items-center justify-center py-24 gap-4">
                        <Loader2 className="w-10 h-10 text-[#008CC9] animate-spin" />
                        <p className="text-gray-500">กำลังค้นหาบทความวิจัย...</p>
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
                        <AlertTriangle className="w-10 h-10 text-red-400 mx-auto mb-3" />
                        <p className="text-red-600 font-medium mb-4">{error}</p>
                        <button
                            onClick={() => fetchData(query)}
                            className="px-6 py-2 bg-[#008CC9] text-white rounded-lg hover:bg-[#007bb5] transition-all flex items-center gap-2 mx-auto"
                        >
                            <RefreshCw className="w-4 h-4" />
                            ลองใหม่
                        </button>
                    </div>
                )}

                {/* Articles Grid */}
                {!loading && !error && data && (
                    <>
                        {data.data.length === 0 ? (
                            <div className="text-center py-16 text-gray-400">
                                <FileText className="w-12 h-12 mx-auto mb-3 opacity-40" />
                                <p>ไม่พบบทความวิจัยที่ตรงกับคำค้นหา</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {data.data.map((article, index) => (
                                    <a
                                        key={article.pmid || `article-${index}`}
                                        href={article.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group bg-white/80 backdrop-blur-md border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all block"
                                    >
                                        {/* PMID Badge */}
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-xs font-mono text-gray-400 bg-gray-100 px-2 py-0.5 rounded-md">
                                                PMID: {article.pmid}
                                            </span>
                                            <span className="text-xs text-[#008CC9] bg-blue-50 px-2 py-0.5 rounded-md font-medium">
                                                {article.year}
                                            </span>
                                        </div>

                                        {/* Title */}
                                        <h3 className="text-sm font-semibold text-gray-800 leading-snug mb-3 line-clamp-3 group-hover:text-[#008CC9] transition-colors">
                                            {article.title}
                                        </h3>

                                        {/* Authors */}
                                        {article.authors.length > 0 && (
                                            <div className="flex items-start gap-1.5 mb-2">
                                                <User className="w-3.5 h-3.5 text-gray-400 mt-0.5 flex-shrink-0" />
                                                <p className="text-xs text-gray-500 line-clamp-1">
                                                    {article.authors.join(", ")}
                                                    {article.authors.length >= 5 && " et al."}
                                                </p>
                                            </div>
                                        )}

                                        {/* Journal */}
                                        <div className="flex items-center gap-1.5">
                                            <BookOpen className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                                            <p className="text-xs text-gray-500 italic line-clamp-1">
                                                {article.journal}
                                                {article.volume && `, Vol.${article.volume}`}
                                                {article.pages && `, pp.${article.pages}`}
                                            </p>
                                        </div>

                                        {/* Open Link */}
                                        <div className="mt-4 flex items-center gap-1 text-xs text-[#008CC9] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ExternalLink className="w-3.5 h-3.5" />
                                            เปิดใน PubMed
                                        </div>
                                    </a>
                                ))}
                            </div>
                        )}
                    </>
                )}

                {/* Disclaimer */}
                <div className="mt-8 bg-blue-50/80 border border-blue-100 rounded-2xl p-5">
                    <p className="text-sm text-gray-600 leading-relaxed">
                        <span className="font-semibold text-[#008CC9]">เกี่ยวกับแหล่งข้อมูล:</span>{" "}
                        บทความวิจัยทั้งหมดดึงมาจาก PubMed ซึ่งเป็นฐานข้อมูลวิจัยทางการแพทย์ที่ใหญ่ที่สุดในโลก
                        ดำเนินการโดย National Center for Biotechnology Information (NCBI), U.S. National Library of Medicine
                    </p>
                </div>
            </main>
        </div>
    );
}
