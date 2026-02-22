"use client";

import { useAuth } from "@/hooks/useAuth";
import { signInWithGoogle } from "@/lib/firebase/auth";
import { useAuthStore } from "@/store/authStore";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const [isAccepted, setIsAccepted] = useState<boolean>(false);
  const { user, profile, loading, error, signInWithGoogle } = useAuth();
  const router = useRouter();

  useEffect(() => {
    console.log("On mounted");
    if (!loading && user && profile) {
      if (!profile.year) {
        console.log("Push to year select screen");
        router.push("/year-select");
      } else {
        console.log("Push to home screen");
        router.push("/");
      }
    }
  }, [user, profile, loading, router]);

  console.log("User: ", user);
  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/assets/background.png')" }}
    >
      {" "}
      {/* Main Content */}
      <div className="z-10 flex flex-col items-center">
        {/* LOGO Area */}
        <div className="text-center">
          <Image alt="logo" src="/assets/logo.png" width={1000} height={1000} />
        </div>

        {/* Login Area */}
        <div className="flex flex-col items-center gap-6 ">
          {/* Google Button Container */}
          <div className="relative group w-full max-w-xs">
            {" "}
            <div
              className={`
                absolute top-2 left-0 w-full h-full rounded-full 
                transition-all duration-300 transform origin-top
                ${isAccepted ? "bg-indigo-100 shadow-md translate-y-1 scale-100" : "bg-gray-100 translate-y-0 scale-95 opacity-50"}
              `}
            ></div>
            {/* Google Button */}
            <button
              onClick={signInWithGoogle}
              disabled={!isAccepted}
              className={`
                relative w-full flex items-center justify-center gap-4 px-8 py-4 bg-white rounded-full 
                border border-slate-100 shadow-sm
                transition-all duration-200
                ${
                  isAccepted
                    ? "hover:-translate-y-1 hover:shadow-lg active:translate-y-0 cursor-pointer text-slate-700"
                    : "opacity-60 cursor-not-allowed text-slate-400 grayscale bg-gray-50"
                }
              `}
            >
              {/* Google Icon (SVG) */}
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.61.81-.23z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>

              <span className="font-bold tracking-wide text-sm md:text-base whitespace-nowrap">
                LOGIN WITH GOOGLE
              </span>
            </button>
          </div>
          <span className="mt-2 text-gray-700">
            Login with @kkumail.com only
          </span>
          {/* Checkbox */}
          <label className="flex items-center gap-3 cursor-pointer group select-none ">
            <div className="relative flex items-center justify-center w-5 h-5">
              <input
                type="checkbox"
                checked={isAccepted}
                onChange={(e) => setIsAccepted(e.target.checked)}
                className="peer w-5 h-5 cursor-pointer appearance-none rounded border-2 border-slate-300 transition-all checked:border-blue-500 checked:bg-blue-500 hover:border-blue-400 focus:ring-2 focus:ring-blue-200 focus:outline-none"
              />
              <svg
                className="pointer-events-none absolute w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200 ease-in-out"
                viewBox="0 0 12 10"
                fill="none"
              >
                <path
                  d="M1 5L4.5 8.5L11 1.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="text-sm text-slate-500 group-hover:text-slate-700 transition-colors font-medium">
              ฉันยอมรับเงื่อนไขการใช้งาน
            </span>
          </label>
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg mb-6 text-center">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
