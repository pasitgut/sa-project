"use client";

import { useEffect, useState, useCallback } from "react";
import {
    Wind,
    RefreshCw,
    MapPin,
    AlertTriangle,
    CheckCircle2,
    AlertCircle,
    Loader2,
    ArrowLeft,
    Clock,
    Thermometer,
    Sun,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface CityAirQuality {
    name: string;
    region: string;
    lat: number;
    lon: number;
    pm25: number | null;
    pm10: number | null;
    uvIndex: number | null;
    europeanAqi: number | null;
    aqiLevel: string;
    aqiColor: string;
    aqiBadgeClass: string;
    updatedAt: string;
}

interface ApiResponse {
    success: boolean;
    count: number;
    fetchedAt: string;
    data: CityAirQuality[];
    error?: string;
}

const BADGE_STYLES: Record<
    string,
    { bg: string; text: string; border: string; badgeBg: string }
> = {
    emerald: {
        bg: "from-emerald-50 to-green-50",
        text: "text-emerald-700",
        border: "border-emerald-200",
        badgeBg: "bg-emerald-100 text-emerald-700",
    },
    amber: {
        bg: "from-amber-50 to-yellow-50",
        text: "text-amber-700",
        border: "border-amber-200",
        badgeBg: "bg-amber-100 text-amber-700",
    },
    orange: {
        bg: "from-orange-50 to-amber-50",
        text: "text-orange-700",
        border: "border-orange-200",
        badgeBg: "bg-orange-100 text-orange-700",
    },
    red: {
        bg: "from-red-50 to-rose-50",
        text: "text-red-700",
        border: "border-red-200",
        badgeBg: "bg-red-100 text-red-700",
    },
    purple: {
        bg: "from-purple-50 to-fuchsia-50",
        text: "text-purple-700",
        border: "border-purple-200",
        badgeBg: "bg-purple-100 text-purple-700",
    },
    gray: {
        bg: "from-gray-50 to-slate-50",
        text: "text-gray-600",
        border: "border-gray-200",
        badgeBg: "bg-gray-100 text-gray-600",
    },
};

function getLevelIcon(level: string) {
    if (level === "ดี") return <CheckCircle2 className="w-3.5 h-3.5" />;
    if (level.includes("อันตราย")) return <AlertTriangle className="w-3.5 h-3.5" />;
    return <AlertCircle className="w-3.5 h-3.5" />;
}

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

export default function AirQualityPage() {
    const [data, setData] = useState<ApiResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchData = useCallback(async () => {
        try {
            setError(null);
            // เรียก internal REST service ที่ /api/air-quality
            const res = await fetch("/api/air-quality");
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const json: ApiResponse = await res.json();
            console.log(json);
            if (!json.success) throw new Error(json.error ?? "Unknown error");
            setData(json);
        } catch (e) {
            console.error(e);
            setError("ไม่สามารถโหลดข้อมูลคุณภาพอากาศได้ กรุณาลองใหม่อีกครั้ง");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleRefresh = () => {
        setRefreshing(true);
        fetchData();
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
                            <Wind className="w-3.5 h-3.5" />
                            คุณภาพอากาศ
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleRefresh}
                            disabled={refreshing || loading}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#008CC9] bg-blue-50 hover:bg-blue-100 rounded-lg transition-all disabled:opacity-50"
                        >
                            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
                            <span className="hidden sm:inline">รีเฟรช</span>
                        </button>
                        <Link
                            href="/"
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-all"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span className="hidden sm:inline">กลับหน้าหลัก</span>
                        </Link>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Page Title */}
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <Wind className="w-7 h-7 text-[#008CC9]" />
                        ดัชนีคุณภาพอากาศในประเทศไทย
                    </h1>
                    <p className="text-gray-500 text-sm mt-1">
                        ข้อมูล PM2.5, PM10, และ UV Index แบบ Real-time จาก{" "}
                        <a
                            href="https://open-meteo.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#008CC9] hover:underline"
                        >
                            Open-Meteo Air Quality API
                        </a>
                    </p>
                    {data?.fetchedAt && (
                        <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            อัปเดตล่าสุด: {formatTime(data.fetchedAt)}
                        </p>
                    )}
                </div>

                {/* AQI Legend */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {[
                        { label: "ดี (PM2.5 ≤ 12)", badge: "bg-emerald-100 text-emerald-700" },
                        { label: "ปานกลาง (≤ 35.4)", badge: "bg-amber-100 text-amber-700" },
                        { label: "แย่ (≤ 55.4)", badge: "bg-orange-100 text-orange-700" },
                        { label: "แย่มาก (≤ 150)", badge: "bg-red-100 text-red-700" },
                        { label: "อันตราย (>150)", badge: "bg-purple-100 text-purple-700" },
                    ].map((item) => (
                        <span
                            key={item.label}
                            className={`text-xs px-3 py-1 rounded-full font-medium ${item.badge}`}
                        >
                            {item.label}
                        </span>
                    ))}
                </div>

                {/* Loading */}
                {loading && (
                    <div className="flex flex-col items-center justify-center py-24 gap-4">
                        <Loader2 className="w-10 h-10 text-[#008CC9] animate-spin" />
                        <p className="text-gray-500">กำลังโหลดข้อมูลคุณภาพอากาศ...</p>
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
                        <AlertTriangle className="w-10 h-10 text-red-400 mx-auto mb-3" />
                        <p className="text-red-600 font-medium mb-4">{error}</p>
                        <button
                            onClick={handleRefresh}
                            className="px-6 py-2 bg-[#008CC9] text-white rounded-lg hover:bg-[#007bb5] transition-all"
                        >
                            ลองใหม่
                        </button>
                    </div>
                )}

                {/* Cities Grid */}
                {!loading && !error && data && (
                    <>
                        <p className="text-sm text-gray-500 mb-4">
                            {data.count} เมืองหลักทั่วประเทศไทย
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {data.data.map((city) => {
                                const style =
                                    BADGE_STYLES[city.aqiBadgeClass] ?? BADGE_STYLES.gray;
                                return (
                                    <div
                                        key={city.name}
                                        className={`bg-gradient-to-br ${style.bg} border ${style.border} rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all`}
                                    >
                                        {/* City Header */}
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h3 className="font-bold text-gray-800">{city.name}</h3>
                                                <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                                                    <MapPin className="w-3 h-3" />
                                                    {city.region}
                                                </p>
                                            </div>
                                            <span
                                                className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ml-2 ${style.badgeBg}`}
                                            >
                                                {getLevelIcon(city.aqiLevel)}
                                                {city.aqiLevel}
                                            </span>
                                        </div>

                                        {/* Measurements */}
                                        <div className="grid grid-cols-3 gap-2">
                                            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 text-center">
                                                <p className="text-[10px] text-gray-500 font-semibold mb-1">PM2.5</p>
                                                <p className={`text-xl font-bold ${style.text}`}>
                                                    {city.pm25 ?? "—"}
                                                </p>
                                                <p className="text-[10px] text-gray-400">µg/m³</p>
                                            </div>
                                            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 text-center">
                                                <p className="text-[10px] text-gray-500 font-semibold mb-1">PM10</p>
                                                <p className="text-xl font-bold text-gray-700">
                                                    {city.pm10 ?? "—"}
                                                </p>
                                                <p className="text-[10px] text-gray-400">µg/m³</p>
                                            </div>
                                            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 text-center">
                                                <p className="text-[10px] text-gray-500 font-semibold mb-1 flex items-center justify-center gap-0.5">
                                                    <Sun className="w-2.5 h-2.5" />UV
                                                </p>
                                                <p className="text-xl font-bold text-gray-700">
                                                    {city.uvIndex ?? "—"}
                                                </p>
                                                <p className="text-[10px] text-gray-400">index</p>
                                            </div>
                                        </div>

                                        {/* EAQI */}
                                        {city.europeanAqi !== null && (
                                            <div className="mt-3 flex items-center gap-2">
                                                <Thermometer className="w-3.5 h-3.5 text-gray-400" />
                                                <p className="text-xs text-gray-500">
                                                    European AQI:{" "}
                                                    <span className="font-semibold text-gray-700">
                                                        {city.europeanAqi}
                                                    </span>
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}

                {/* Info Box */}
                <div className="mt-8 bg-blue-50/80 border border-blue-100 rounded-2xl p-5">
                    <h4 className="font-semibold text-[#008CC9] text-sm mb-2 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        ทำไมคุณภาพอากาศถึงสำคัญต่อสุขภาพปอด?
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        ฝุ่น PM2.5 และ PM10 สามารถแทรกซึมเข้าสู่ทางเดินหายใจส่วนล่าง
                        กระตุ้นการอักเสบ และทำให้เกิดเสียงปอดผิดปกติได้ เช่น Wheeze และ Crackle
                        การติดตามคุณภาพอากาศจึงเป็นส่วนสำคัญในการประเมินสุขภาพผู้ป่วยโรคทางเดินหายใจ
                    </p>
                </div>
            </main>
        </div>
    );
}
