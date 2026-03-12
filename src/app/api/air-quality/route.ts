import { NextResponse } from "next/server";

// เมืองหลักในประเทศไทย (lat, lon, ชื่อเมือง)
const TH_CITIES = [
    { name: "กรุงเทพมหานคร", lat: 13.75, lon: 100.52, region: "ภาคกลาง" },
    { name: "เชียงใหม่", lat: 18.79, lon: 98.98, region: "ภาคเหนือ" },
    { name: "เชียงราย", lat: 19.9, lon: 99.83, region: "ภาคเหนือ" },
    { name: "ขอนแก่น", lat: 16.45, lon: 102.83, region: "ภาคตะวันออกเฉียงเหนือ" },
    { name: "อุดรธานี", lat: 17.41, lon: 102.79, region: "ภาคตะวันออกเฉียงเหนือ" },
    { name: "นครราชสีมา", lat: 14.97, lon: 102.12, region: "ภาคตะวันออกเฉียงเหนือ" },
    { name: "สุราษฎร์ธานี", lat: 9.14, lon: 99.33, region: "ภาคใต้" },
    { name: "หาดใหญ่", lat: 7.01, lon: 100.47, region: "ภาคใต้" },
    { name: "ภูเก็ต", lat: 7.89, lon: 98.4, region: "ภาคใต้" },
    { name: "พัทยา", lat: 12.93, lon: 100.88, region: "ภาคตะวันออก" },
    { name: "พิษณุโลก", lat: 16.83, lon: 100.26, region: "ภาคเหนือตอนล่าง" },
    { name: "นครสวรรค์", lat: 15.7, lon: 100.13, region: "ภาคกลาง" },
];

export interface CityAirQuality {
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

function classifyAQI(pm25: number | null): {
    level: string;
    color: string;
    badge: string;
} {
    if (pm25 === null) return { level: "ไม่มีข้อมูล", color: "gray", badge: "gray" };
    if (pm25 <= 12) return { level: "ดี", color: "green", badge: "emerald" };
    if (pm25 <= 35.4) return { level: "ปานกลาง", color: "yellow", badge: "amber" };
    if (pm25 <= 55.4) return { level: "แย่ (ผู้ที่ไวต่อมลพิษ)", color: "orange", badge: "orange" };
    if (pm25 <= 150) return { level: "แย่", color: "red", badge: "red" };
    return { level: "อันตรายมาก", color: "purple", badge: "purple" };
}

async function fetchWithTimeout(url: string, timeout = 5000) {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    try {
        const res = await fetch(url, { signal: controller.signal, next: { revalidate: 300 } });
        return res;
    } finally {
        clearTimeout(id);
    }
}
export async function GET() {
    try {
        const lats = TH_CITIES.map((c) => c.lat).join(",");
        const lons = TH_CITIES.map((c) => c.lon).join(",");

        // เรียก Open-Meteo Air Quality API (internal REST call → Open-Meteo)
        const url =
            `https://air-quality-api.open-meteo.com/v1/air-quality` +
            `?latitude=${lats}&longitude=${lons}` +
            `&current=pm10,pm2_5,uv_index,european_aqi` +
            `&forecast_days=1`;

        const res = await fetchWithTimeout(url);

        if (!res.ok) {
            return NextResponse.json(
                { error: "ไม่สามารถดึงข้อมูลจาก Open-Meteo API ได้" },
                { status: 502 }
            );
        }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const raw: any[] = await res.json();
        const fetchedAt = new Date().toISOString();
        const cities: CityAirQuality[] = TH_CITIES.map((city, i) => {
            const d = raw[i];
            const current = d.current ?? {};
            const pm25Raw: number | null = current.pm2_5 ?? null;
            const pm10Raw: number | null = current.pm10 ?? null;
            const uvRaw: number | null = current.uv_index ?? null;
            const eaqi: number | null = current.european_aqi ?? null;

            const { level, color, badge } = classifyAQI(pm25Raw);

            return {
                name: city.name,
                region: city.region,
                lat: city.lat,
                lon: city.lon,
                pm25: pm25Raw !== null ? Math.round(pm25Raw * 10) / 10 : null,
                pm10: pm10Raw !== null ? Math.round(pm10Raw * 10) / 10 : null,
                uvIndex: uvRaw !== null ? Math.round(uvRaw * 10) / 10 : null,
                europeanAqi: eaqi,
                aqiLevel: level,
                aqiColor: color,
                aqiBadgeClass: badge,
                updatedAt: current.time ?? fetchedAt,
            };
        });

        return NextResponse.json({
            success: true,
            count: cities.length,
            fetchedAt,
            data: cities,
        });
    } catch (err) {
        console.error("[air-quality] error:", err);
        return NextResponse.json(
            { error: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์" },
            { status: 500 }
        );
    }
}
