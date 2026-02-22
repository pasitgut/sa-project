"use client";

import { useAuth } from "@/hooks/useAuth";
import { updateUserYear } from "@/lib/firebase/firestore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function YearSelectPage() {
  const { user, profile, loading, refreshProfile } = useAuth();
  const router = useRouter();
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
    if (!loading && profile?.year) {
      router.push("/");
    }
  }, [user, profile, loading, router]);

  const handleSubmit = async () => {
    if (!selectedYear || !user) return;
    setSaving(true);
    try {
      await updateUserYear(user.uid, selectedYear);
      await refreshProfile();
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="glass-card p-10 max-w-md w-full animate-fade-in-up">
        <h1 className="text-2xl font-bold mb-2 gradient-text text-center">
          เลือกชั้นปี
        </h1>
        <p className="text-gray-400 text-center mb-8 text-sm">
          กรุณาเลือกชั้นปีของคุณเพื่อดำเนินการต่อ
        </p>

        <div className="grid grid-cols-3 gap-3 mb-8">
          {[1, 2, 3, 4, 5, 6].map((year) => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              className={`p-4 rounded-xl font-bold text-lg transition-all duration-300 border ${
                selectedYear === year
                  ? "border-primary bg-primary/20 text-primary-light shadow-lg shadow-primary/20"
                  : "border-glass-border bg-glass-bg text-gray-400 hover:border-primary/30 hover:text-foreground"
              }`}
            >
              ปี {year}
            </button>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={!selectedYear || saving}
          className="btn-primary w-full py-4 text-lg"
        >
          {saving ? (
            <div className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
          ) : (
            "ยืนยัน"
          )}
        </button>
      </div>
    </div>
  );
}
