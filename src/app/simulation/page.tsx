"use client";

import Navbar from "@/components/layout/Navbar";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import { useAuth } from "@/hooks/useAuth";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const contentData = [
  {
    id: 1,
    title: "สถานการณ์ที่ 1",
    description:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    image: "/images/patient-1.png",
  },
  {
    id: 2,
    title: "สถานการณ์ที่ 2",
    description:
      "Explore advanced scenarios with our interactive simulation tools designed for medical professionals. Enhance your diagnostic skills with real-time feedback.",
    image: "/images/patient-2.png",
  },
  {
    id: 3,
    title: "สถานการณ์ที่ 3",
    description:
      "Specialized learning materials focusing on pediatric lung sounds and respiratory conditions. Comprehensive guides and audio samples included.",
    image: "/images/patient-3.png",
  },
];

export default function SimulationPage() {
  const router = useRouter();
  const { profile } = useAuth();

  useEffect(() => {
    if (!profile) return;
    const init = async () => {
      if (!profile?.preTestCompleted) {
        router.push("/");
        return;
      }
    };
    init();
  }, [profile, router]); // เพิ่ม router ใน dependency array

  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const prevSlide = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? contentData.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex); // แก้จาก (prev) => (prev = newIndex) เป็นค่าใหม่ตรงๆ
  };

  const nextSlide = () => {
    const isLastSlide = currentIndex === contentData.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const currentItem = contentData[currentIndex];

  return (
    <ProtectedRoute>
      <div
        // บนมือถือเปลี่ยนเป็น overflow-auto เผื่อหน้าจอเล็กมากจะได้ไถลงได้
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat bg-fixed relative overflow-auto lg:overflow-hidden font-sans flex flex-col"
        style={{ backgroundImage: "url('/assets/background.png')" }}
      >
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />

          {/* Main Content */}
          <div className="flex-1 flex flex-col md:flex-row items-center justify-center px-6 md:px-12 lg:px-24 gap-8 md:gap-12 py-8 md:py-0 w-full max-w-7xl mx-auto">
            {/* Left Column: Text (บนมือถือจะอยู่ด้านล่าง / บน Desktop อยู่ซ้าย) */}
            <div className="order-2 md:order-1 flex-1 space-y-4 md:space-y-6 w-full max-w-lg flex flex-col items-center md:items-start text-center md:text-left">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2D8CBA] leading-tight">
                {currentItem.title}
              </h1>

              <p className="text-gray-600 text-sm md:text-base leading-relaxed text-center md:text-justify px-4 md:px-0">
                {currentItem.description}
              </p>

              <div className="pt-2 md:pt-4 w-full md:w-auto px-4 md:px-0">
                <Link href={`/simulation/${currentItem.id}`} className="block">
                  <button className="bg-[#2D8CBA] hover:bg-[#257a9e] text-white px-6 md:px-8 py-3.5 md:py-3 rounded-full shadow-lg transition-all duration-300 font-medium text-base w-full md:w-auto">
                    เริ่มทำสื่อการเรียนรู้
                  </button>
                </Link>
              </div>
            </div>

            {/* Right Column: Image & Navigation (บนมือถือจะอยู่ด้านบน / บน Desktop อยู่ขวา) */}
            <div className="order-1 md:order-2 flex-1 relative flex justify-center items-center w-full max-w-[280px] sm:max-w-sm md:max-w-md">
              {/* Left Arrow Button */}
              <button
                onClick={prevSlide}
                className="absolute -left-6 md:left-0 z-20 p-2 rounded-full bg-white/40 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none hover:bg-white/60 md:hover:bg-white/50 text-[#2D8CBA] transition-all"
              >
                <ChevronLeft
                  className="w-8 h-8 md:w-12 md:h-12"
                  strokeWidth={2}
                />
              </button>

              {/* Image Container */}
              <div className="relative w-full aspect-square flex items-center justify-center">
                <div className="w-full h-full relative">
                  {/* เปลี่ยน img กลับไปเป็น <Image /> ของ Next.js ได้ตามต้องการ */}
                  <img
                    src={
                      currentItem.image ||
                      "https://placehold.co/500x500/e2e8f0/2D8CBA?text=Patient+Illustration"
                    }
                    alt={currentItem.title}
                    className="object-contain w-full h-full drop-shadow-xl transition-opacity duration-300"
                  />
                </div>
              </div>

              {/* Right Arrow Button */}
              <button
                onClick={nextSlide}
                className="absolute -right-6 md:right-0 z-20 p-2 rounded-full bg-white/40 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none hover:bg-white/60 md:hover:bg-white/50 text-[#2D8CBA] transition-all"
              >
                <ChevronRight
                  className="w-8 h-8 md:w-12 md:h-12"
                  strokeWidth={2}
                />
              </button>
            </div>
          </div>

          {/* Dots Indicators (Pagination) */}
          <div className="flex justify-center gap-3 pb-8 md:pb-10 pt-4 md:pt-0">
            {contentData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? "bg-[#2D8CBA] w-6 md:w-8"
                    : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
