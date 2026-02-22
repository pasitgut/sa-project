"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";
import {
    getAllUsers,
    getAllExamResults,
    getAllSimulationResults,
    getAllSurveyResults,
} from "@/lib/firebase/firestore";
import {
    exportToCSV,
    formatUsersForCSV,
    formatExamResultsForCSV,
    formatSurveyResultsForCSV,
    formatSimulationResultsForCSV,
    formatTimestamp,
    confidenceQuestions,
    satisfactionQuestions,
} from "@/lib/csv";
import { preTestSets, postTestSets } from "@/data/exam-sets";
import { scenariosData } from "@/data/scenarios";
import {
    Users,
    FileSpreadsheet,
    ClipboardList,
    Download,
    Search,
    RefreshCw,
    BarChart3,
    Activity,
    CheckCircle2,
    Loader2,
    Gamepad2,
    ChevronDown,
    ChevronUp,
    X,
    Lock,
    LogOut,
    Eye,
    EyeOff,
} from "lucide-react";
import Link from "next/link";

type TabKey = "users" | "exams" | "simulations" | "surveys";

const ADMIN_USERNAME = process.env.NEXT_PUBLIC_ADMIN_USERNAME ?? "admin";
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? "lungsound2025";
const SESSION_KEY = "admin_authenticated";

export default function AdminDashboard() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [checkingSession, setCheckingSession] = useState(true);

    useEffect(() => {
        const stored = sessionStorage.getItem(SESSION_KEY);
        if (stored === "true") {
            setIsAuthenticated(true);
        }
        setCheckingSession(false);
    }, []);

    const handleLogin = useCallback((username: string, password: string): boolean => {
        if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
            sessionStorage.setItem(SESSION_KEY, "true");
            setIsAuthenticated(true);
            return true;
        }
        return false;
    }, []);

    const handleLogout = useCallback(() => {
        sessionStorage.removeItem(SESSION_KEY);
        setIsAuthenticated(false);
    }, []);

    if (checkingSession) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
                <Loader2 className="w-10 h-10 text-[#008CC9] animate-spin" />
            </div>
        );
    }

    if (!isAuthenticated) {
        return <AdminLoginForm onLogin={handleLogin} />;
    }

    return <AdminDashboardContent onLogout={handleLogout} />;
}

/* ========== Admin Login Form ========== */
function AdminLoginForm({ onLogin }: { onLogin: (u: string, p: string) => boolean }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        if (!username.trim() || !password.trim()) {
            setError("กรุณากรอก Username และ Password");
            return;
        }
        const success = onLogin(username.trim(), password.trim());
        if (!success) {
            setError("Username หรือ Password ไม่ถูกต้อง");
            setPassword("");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 p-4">
            <div className="w-full max-w-sm">
                <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl shadow-blue-100/50 border border-white/60 p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#008CC9] to-[#006E90] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200">
                            <Lock className="w-8 h-8 text-white" />
                        </div>
                        <h1 className="text-xl font-bold text-gray-800">Admin Dashboard</h1>
                        <p className="text-sm text-gray-500 mt-1">กรุณาเข้าสู่ระบบเพื่อดำเนินการต่อ</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#008CC9]/30 focus:border-[#008CC9] transition-all text-sm"
                                placeholder="กรอก username"
                                autoFocus
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-2.5 pr-10 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#008CC9]/30 focus:border-[#008CC9] transition-all text-sm"
                                    placeholder="กรอก password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="text-sm text-red-600 bg-red-50 px-4 py-2 rounded-lg text-center">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full py-2.5 bg-gradient-to-r from-[#008CC9] to-[#006E90] text-white font-medium rounded-xl hover:shadow-lg hover:shadow-blue-200 transition-all text-sm"
                        >
                            เข้าสู่ระบบ
                        </button>
                    </form>
                </div>
                <p className="text-center text-xs text-gray-400 mt-4">
                    Lung Sound Learn — Admin Panel
                </p>
            </div>
        </div>
    );
}

/* ========== Admin Dashboard Content (after authenticated) ========== */
function AdminDashboardContent({ onLogout }: { onLogout: () => void }) {
    const { loading: authLoading } = useAuth();

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [users, setUsers] = useState<Record<string, any>[]>([]);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [examResults, setExamResults] = useState<Record<string, any>[]>([]);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [simulationResults, setSimulationResults] = useState<Record<string, any>[]>([]);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [surveyResults, setSurveyResults] = useState<Record<string, any>[]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<TabKey>("users");
    const [searchQuery, setSearchQuery] = useState("");
    const [refreshing, setRefreshing] = useState(false);

    const fetchData = async () => {
        try {
            setError(null);
            const [u, e, sim, s] = await Promise.all([
                getAllUsers(),
                getAllExamResults(),
                getAllSimulationResults(),
                getAllSurveyResults(),
            ]);
            setUsers(u);
            setExamResults(e);
            setSimulationResults(sim);
            setSurveyResults(s);
        } catch (err) {
            console.error("Error fetching admin data:", err);
            setError("ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่อีกครั้ง");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        if (!authLoading) {
            fetchData();
        }
    }, [authLoading]);

    const handleRefresh = () => {
        setRefreshing(true);
        fetchData();
    };

    // Stats
    const stats = useMemo(() => {
        const total = users.length;
        const preTestDone = users.filter((u) => u.preTestCompleted).length;
        const postTestDone = users.filter((u) => u.postTestCompleted).length;
        const simulationDone = users.filter((u) => u.simulationCompleted).length;
        const surveyDone = users.filter((u) => u.serveyCompleted).length;

        const preTestScores = users
            .filter((u) => u.preTestScore != null)
            .map((u) => Number(u.preTestScore));
        const postTestScores = users
            .filter((u) => u.postTestScore != null)
            .map((u) => Number(u.postTestScore));

        const avgPre =
            preTestScores.length > 0
                ? (preTestScores.reduce((a, b) => a + b, 0) / preTestScores.length).toFixed(1)
                : "—";
        const avgPost =
            postTestScores.length > 0
                ? (postTestScores.reduce((a, b) => a + b, 0) / postTestScores.length).toFixed(1)
                : "—";

        return { total, preTestDone, postTestDone, simulationDone, surveyDone, avgPre, avgPost };
    }, [users]);

    // Filtered users
    const filteredUsers = useMemo(() => {
        if (!searchQuery.trim()) return users;
        const q = searchQuery.toLowerCase();
        return users.filter(
            (u) =>
                (u.displayName ?? "").toLowerCase().includes(q) ||
                (u.email ?? "").toLowerCase().includes(q),
        );
    }, [users, searchQuery]);

    // Export handlers
    const handleExportUsers = () => {
        exportToCSV(formatUsersForCSV(users), `lung-sounds-users-${Date.now()}`);
    };
    const handleExportExams = () => {
        exportToCSV(formatExamResultsForCSV(examResults, users), `lung-sounds-exam-results-${Date.now()}`);
    };
    const handleExportSimulations = () => {
        exportToCSV(formatSimulationResultsForCSV(simulationResults, users), `lung-sounds-simulation-results-${Date.now()}`);
    };
    const handleExportSurveys = () => {
        exportToCSV(formatSurveyResultsForCSV(surveyResults, users), `lung-sounds-survey-results-${Date.now()}`);
    };
    const handleExportAll = () => {
        handleExportUsers();
        setTimeout(() => handleExportExams(), 300);
        setTimeout(() => handleExportSimulations(), 600);
        setTimeout(() => handleExportSurveys(), 900);
    };

    if (authLoading || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-12 h-12 text-[#008CC9] animate-spin" />
                    <p className="text-gray-500 text-lg">กำลังโหลดข้อมูล...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
                <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md">
                    <p className="text-red-500 text-lg mb-4">{error}</p>
                    <button onClick={handleRefresh} className="px-6 py-2 bg-[#008CC9] text-white rounded-lg">
                        ลองใหม่
                    </button>
                </div>
            </div>
        );
    }

    const tabs: { key: TabKey; label: string; icon: React.ReactNode; count: number }[] = [
        { key: "users", label: "ผู้ใช้", icon: <Users className="w-4 h-4" />, count: users.length },
        { key: "exams", label: "ผลสอบ", icon: <ClipboardList className="w-4 h-4" />, count: examResults.length },
        { key: "simulations", label: "Simulation", icon: <Gamepad2 className="w-4 h-4" />, count: simulationResults.length },
        { key: "surveys", label: "แบบประเมิน", icon: <FileSpreadsheet className="w-4 h-4" />, count: surveyResults.length },
    ];

    const exportFnMap: Record<TabKey, () => void> = {
        users: handleExportUsers,
        exams: handleExportExams,
        simulations: handleExportSimulations,
        surveys: handleExportSurveys,
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/" className="flex items-center gap-2 text-[#006E90] font-bold text-xl">
                            <Activity className="w-7 h-7" />
                            <span className="hidden sm:inline">Lung Sound Learn</span>
                        </Link>
                        <div className="hidden sm:block h-6 w-px bg-gray-300" />
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-gradient-to-r from-[#008CC9] to-[#006E90] px-3 py-1 rounded-full">
                            <BarChart3 className="w-3.5 h-3.5" />
                            Admin
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleRefresh}
                            disabled={refreshing}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#008CC9] bg-blue-50 hover:bg-blue-100 rounded-lg transition-all disabled:opacity-50"
                        >
                            <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
                            <span className="hidden sm:inline">รีเฟรช</span>
                        </button>
                        <button
                            onClick={handleExportAll}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#008CC9] to-[#006E90] hover:shadow-lg hover:shadow-blue-200 rounded-lg transition-all"
                        >
                            <Download className="w-4 h-4" />
                            <span className="hidden sm:inline">Export ทั้งหมด</span>
                        </button>
                        <button
                            onClick={onLogout}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-500 bg-red-50 hover:bg-red-100 rounded-lg transition-all"
                        >
                            <LogOut className="w-4 h-4" />
                            <span className="hidden sm:inline">ออกจากระบบ</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Summary Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
                    <StatCard label="ผู้ใช้ทั้งหมด" value={stats.total} icon={<Users className="w-5 h-5" />} color="blue" />
                    <StatCard label="ทำ Pre-test" value={stats.preTestDone} sub={`เฉลี่ย ${stats.avgPre} คะแนน`} icon={<ClipboardList className="w-5 h-5" />} color="emerald" />
                    <StatCard label="ทำ Simulation" value={stats.simulationDone} icon={<Gamepad2 className="w-5 h-5" />} color="violet" />
                    <StatCard label="ทำ Post-test" value={stats.postTestDone} sub={`เฉลี่ย ${stats.avgPost} คะแนน`} icon={<CheckCircle2 className="w-5 h-5" />} color="amber" />
                    <StatCard label="ทำ Survey" value={stats.surveyDone} icon={<FileSpreadsheet className="w-5 h-5" />} color="rose" />
                </div>

                {/* Tabs + Search */}
                <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg shadow-blue-100/50 border border-white/60 overflow-hidden">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between border-b border-gray-100 p-4 gap-4">
                        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 overflow-x-auto">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.key}
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === tab.key
                                        ? "bg-white text-[#008CC9] shadow-sm"
                                        : "text-gray-500 hover:text-gray-700"
                                        }`}
                                >
                                    {tab.icon}
                                    <span className="hidden sm:inline">{tab.label}</span>
                                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${activeTab === tab.key ? "bg-blue-100 text-[#008CC9]" : "bg-gray-200 text-gray-500"}`}>
                                        {tab.count}
                                    </span>
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-3">
                            {activeTab === "users" && (
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="ค้นหาชื่อ, อีเมล..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#008CC9]/30 focus:border-[#008CC9] w-56 transition-all"
                                    />
                                </div>
                            )}
                            <button
                                onClick={exportFnMap[activeTab]}
                                className="flex items-center gap-2 px-3 py-2 text-sm text-[#008CC9] border border-[#008CC9]/30 hover:bg-blue-50 rounded-lg transition-all whitespace-nowrap"
                            >
                                <Download className="w-4 h-4" />
                                Export CSV
                            </button>
                        </div>
                    </div>

                    {/* Table Content */}
                    <div className="overflow-x-auto">
                        {activeTab === "users" && <UsersTable users={filteredUsers} />}
                        {activeTab === "exams" && <ExamResultsDetailTable results={examResults} users={users} />}
                        {activeTab === "simulations" && <SimulationResultsDetailTable results={simulationResults} users={users} />}
                        {activeTab === "surveys" && <SurveyResultsDetailTable results={surveyResults} users={users} />}
                    </div>
                </div>
            </main>
        </div>
    );
}

/* ========== Stat Card ========== */
function StatCard({ label, value, sub, icon, color }: { label: string; value: number | string; sub?: string; icon: React.ReactNode; color: string }) {
    const colorMap: Record<string, string> = {
        blue: "from-blue-500 to-cyan-500",
        emerald: "from-emerald-500 to-teal-500",
        violet: "from-violet-500 to-purple-500",
        amber: "from-amber-500 to-orange-500",
        rose: "from-rose-500 to-pink-500",
    };
    return (
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5 shadow-md shadow-blue-50 border border-white/60 hover:shadow-lg hover:-translate-y-0.5 transition-all group">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorMap[color]} flex items-center justify-center text-white mb-3 group-hover:scale-110 transition-transform`}>
                {icon}
            </div>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
            <p className="text-sm text-gray-500 mt-0.5">{label}</p>
            {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
        </div>
    );
}

/* ========== Status Badge ========== */
function StatusBadge({ done, score }: { done?: boolean; score?: number | null }) {
    if (!done) {
        return <span className="inline-flex items-center gap-1 text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">ยังไม่ทำ</span>;
    }
    return (
        <span className="inline-flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
            <CheckCircle2 className="w-3 h-3" />
            {score != null ? `${score} คะแนน` : "เสร็จ"}
        </span>
    );
}

/* ========== Users Table ========== */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function UsersTable({ users }: { users: Record<string, any>[] }) {
    if (users.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                <Users className="w-12 h-12 mb-3 opacity-40" />
                <p>ไม่พบข้อมูลผู้ใช้</p>
            </div>
        );
    }
    return (
        <table className="w-full text-sm">
            <thead>
                <tr className="bg-gray-50/80 text-gray-500 text-left">
                    <th className="px-4 py-3 font-medium">#</th>
                    <th className="px-4 py-3 font-medium">ชื่อ</th>
                    <th className="px-4 py-3 font-medium">อีเมล</th>
                    <th className="px-4 py-3 font-medium text-center">ชั้นปี</th>
                    <th className="px-4 py-3 font-medium text-center">Pre-test</th>
                    <th className="px-4 py-3 font-medium text-center">Simulation</th>
                    <th className="px-4 py-3 font-medium text-center">Post-test</th>
                    <th className="px-4 py-3 font-medium text-center">Survey</th>
                    <th className="px-4 py-3 font-medium">สร้างเมื่อ</th>
                </tr>
            </thead>
            <tbody>
                {users.map((u, i) => (
                    <tr key={u.uid ?? i} className="border-t border-gray-50 hover:bg-blue-50/30 transition-colors">
                        <td className="px-4 py-3 text-gray-400">{i + 1}</td>
                        <td className="px-4 py-3 font-medium text-gray-800 max-w-[180px] truncate">{u.displayName ?? "—"}</td>
                        <td className="px-4 py-3 text-gray-600 max-w-[200px] truncate">{u.email ?? "—"}</td>
                        <td className="px-4 py-3 text-center">
                            {u.year ? <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-[#008CC9] text-xs font-bold">{u.year}</span> : <span className="text-gray-300">—</span>}
                        </td>
                        <td className="px-4 py-3 text-center"><StatusBadge done={u.preTestCompleted} score={u.preTestScore} /></td>
                        <td className="px-4 py-3 text-center"><StatusBadge done={u.simulationCompleted} /></td>
                        <td className="px-4 py-3 text-center"><StatusBadge done={u.postTestCompleted} score={u.postTestScore} /></td>
                        <td className="px-4 py-3 text-center"><StatusBadge done={u.serveyCompleted} /></td>
                        <td className="px-4 py-3 text-gray-400 text-xs whitespace-nowrap">{formatTimestamp(u.createdAt)}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

/* ========== Exam Results Detail Table ========== */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function ExamResultsDetailTable({ results, users }: { results: Record<string, any>[]; users: Record<string, any>[] }) {
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const userMap = useMemo(() => new Map(users.map((u) => [u.uid ?? u.docId, u])), [users]);

    if (results.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                <ClipboardList className="w-12 h-12 mb-3 opacity-40" />
                <p>ไม่พบผลสอบ</p>
            </div>
        );
    }

    return (
        <div className="divide-y divide-gray-100">
            {results.map((r, i) => {
                const docId = String(r.docId ?? "");
                const uid = docId.replace(/_pretest$/, "").replace(/_posttest$/, "");
                const user = userMap.get(uid);
                const isPretest = docId.includes("pretest");
                const examType = isPretest ? "Pre-test" : "Post-test";
                const sets = isPretest ? preTestSets : postTestSets;
                const setId = r.setId ?? 1;
                const examSet = sets.find((s) => s.id === setId) ?? sets[0];
                const answers: { questionId: string; selectedAnswers: number[] }[] = r.answers ?? [];
                const isExpanded = expandedId === docId;

                return (
                    <div key={docId || i}>
                        {/* Summary Row */}
                        <button
                            onClick={() => setExpandedId(isExpanded ? null : docId)}
                            className="w-full flex items-center gap-4 px-4 py-3 text-left hover:bg-blue-50/30 transition-colors"
                        >
                            <span className="text-gray-400 text-sm w-8">{i + 1}</span>
                            <span className="font-medium text-gray-800 min-w-[140px] truncate">{user?.displayName ?? uid}</span>
                            <span className="text-gray-500 text-sm min-w-[180px] truncate">{user?.email ?? ""}</span>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${isPretest ? "bg-blue-100 text-blue-700" : "bg-amber-100 text-amber-700"}`}>
                                {examType} Set {setId}
                            </span>
                            <span className="font-semibold text-gray-800 ml-auto">{r.score ?? "—"} คะแนน</span>
                            <span className="text-gray-400 text-xs">{formatTimestamp(r.completedAt)}</span>
                            {isExpanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                        </button>

                        {/* Expanded Detail */}
                        {isExpanded && examSet && (
                            <div className="bg-gray-50/50 px-4 pb-4">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="text-gray-500 text-left text-xs">
                                            <th className="px-3 py-2 font-medium w-12">ข้อ</th>
                                            <th className="px-3 py-2 font-medium">คำถาม</th>
                                            <th className="px-3 py-2 font-medium">คำตอบที่เลือก</th>
                                            <th className="px-3 py-2 font-medium">เฉลย</th>
                                            <th className="px-3 py-2 font-medium text-center w-20">ผลลัพธ์</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {examSet.questions.map((q, qi) => {
                                            const userAnswer = answers.find((a) => a.questionId === q.id);
                                            const selected = userAnswer?.selectedAnswers ?? [];
                                            const selectedLabels = selected.map((idx) => q.options[idx]).join(", ");
                                            const correctLabels = q.correctAnswers.map((idx) => q.options[idx]).join(", ");
                                            const isCorrect = userAnswer
                                                ? JSON.stringify([...selected].sort()) === JSON.stringify([...q.correctAnswers].sort())
                                                : false;

                                            return (
                                                <tr key={q.id} className="border-t border-gray-100">
                                                    <td className="px-3 py-2 text-gray-400">{qi + 1}</td>
                                                    <td className="px-3 py-2 text-gray-700 max-w-[300px]">{q.question}</td>
                                                    <td className="px-3 py-2 text-gray-600 max-w-[200px]">{selectedLabels || <span className="text-gray-300 italic">ไม่ได้ตอบ</span>}</td>
                                                    <td className="px-3 py-2 text-gray-600 max-w-[200px]">{correctLabels}</td>
                                                    <td className="px-3 py-2 text-center">
                                                        {userAnswer ? (
                                                            isCorrect ? (
                                                                <span className="inline-flex items-center gap-1 text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                                                                    <CheckCircle2 className="w-3 h-3" /> ถูก
                                                                </span>
                                                            ) : (
                                                                <span className="inline-flex items-center gap-1 text-xs text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                                                                    <X className="w-3 h-3" /> ผิด
                                                                </span>
                                                            )
                                                        ) : (
                                                            <span className="text-gray-300">—</span>
                                                        )}
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

/* ========== Simulation Results Detail Table ========== */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function SimulationResultsDetailTable({ results, users }: { results: Record<string, any>[]; users: Record<string, any>[] }) {
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const userMap = useMemo(() => new Map(users.map((u) => [u.uid ?? u.docId, u])), [users]);
    const scenarioMap = useMemo(() => new Map(scenariosData.map((s) => [s.id, s])), []);

    if (results.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                <Gamepad2 className="w-12 h-12 mb-3 opacity-40" />
                <p>ไม่พบข้อมูล Simulation</p>
            </div>
        );
    }

    return (
        <div className="divide-y divide-gray-100">
            {results.map((r, i) => {
                const user = userMap.get(r.docId);
                const scenario = scenarioMap.get(r.scenarioId);
                const isExpanded = expandedId === (r.docId ?? String(i));

                const correctDiagnosis = scenario
                    ? scenario.correctDiagnosis.map((idx) => scenario.diagnosisOptions[idx])
                    : [];
                const userDiagnosis: string[] = Array.isArray(r.activity1Answers) ? r.activity1Answers : [];

                const orderItems = scenario?.orderingActivity?.items ?? [];
                const correctOrder = [...orderItems].sort((a, b) => a.correctPosition - b.correctPosition);
                // activity2FirstOrder stores TEXT strings (not IDs)
                const userOrderTexts: string[] = Array.isArray(r.activity2FirstOrder) ? r.activity2FirstOrder : [];

                return (
                    <div key={r.docId ?? i}>
                        <button
                            onClick={() => setExpandedId(isExpanded ? null : (r.docId ?? String(i)))}
                            className="w-full flex items-center gap-4 px-4 py-3 text-left hover:bg-blue-50/30 transition-colors"
                        >
                            <span className="text-gray-400 text-sm w-8">{i + 1}</span>
                            <span className="font-medium text-gray-800 min-w-[140px] truncate">{user?.displayName ?? r.docId ?? "—"}</span>
                            <span className="text-gray-500 text-sm min-w-[180px] truncate">{user?.email ?? ""}</span>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-violet-100 text-violet-700">
                                {scenario?.title ?? r.scenarioId ?? "—"}
                            </span>
                            <span className="text-gray-400 text-xs ml-auto">{formatTimestamp(r.completedAt)}</span>
                            {isExpanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                        </button>

                        {isExpanded && (
                            <div className="bg-gray-50/50 px-6 pb-4 space-y-4">
                                {scenario && (
                                    <p className="text-sm text-gray-500">
                                        <span className="font-medium text-gray-700">{scenario.title}</span> — {scenario.description}
                                    </p>
                                )}

                                {/* Activity 1: Diagnosis */}
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-700 mb-2">🩺 Activity 1: การวินิจฉัย</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {scenario?.diagnosisOptions.map((opt, idx) => {
                                            const isSelected = userDiagnosis.includes(opt);
                                            const isCorrectAnswer = scenario.correctDiagnosis.includes(idx);

                                            let className = "inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ";
                                            if (isSelected && isCorrectAnswer) {
                                                className += "bg-emerald-50 border-emerald-300 text-emerald-700";
                                            } else if (isSelected && !isCorrectAnswer) {
                                                className += "bg-red-50 border-red-300 text-red-700";
                                            } else if (!isSelected && isCorrectAnswer) {
                                                className += "bg-amber-50 border-amber-300 text-amber-600";
                                            } else {
                                                className += "bg-gray-50 border-gray-200 text-gray-400";
                                            }

                                            return (
                                                <span key={opt} className={className}>
                                                    {isSelected && isCorrectAnswer && <CheckCircle2 className="w-3 h-3" />}
                                                    {isSelected && !isCorrectAnswer && <X className="w-3 h-3" />}
                                                    {opt}
                                                    {!isSelected && isCorrectAnswer && " (เฉลย)"}
                                                </span>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Activity 2: Ordering */}
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-700 mb-2">📋 Activity 2: ลำดับการพยาบาล</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1 font-medium">คำตอบของผู้ใช้:</p>
                                            <ol className="space-y-1">
                                                {userOrderTexts.map((text: string, idx: number) => {
                                                    const correctText = correctOrder[idx]?.text ?? "";
                                                    const isCorrectPosition = text === correctText;
                                                    return (
                                                        <li key={idx} className={`flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg ${isCorrectPosition ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"}`}>
                                                            <span className="font-bold text-xs w-5">{idx + 1}.</span>
                                                            <span>{text || "—"}</span>
                                                            {isCorrectPosition ? <CheckCircle2 className="w-3 h-3 ml-auto" /> : <X className="w-3 h-3 ml-auto" />}
                                                        </li>
                                                    );
                                                })}
                                            </ol>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1 font-medium">ลำดับที่ถูกต้อง:</p>
                                            <ol className="space-y-1">
                                                {correctOrder.map((item, idx) => (
                                                    <li key={item.id} className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700">
                                                        <span className="font-bold text-xs w-5">{idx + 1}.</span>
                                                        <span>{item.text}</span>
                                                    </li>
                                                ))}
                                            </ol>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

/* ========== Survey Results Detail Table ========== */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function SurveyResultsDetailTable({ results, users }: { results: Record<string, any>[]; users: Record<string, any>[] }) {
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const userMap = useMemo(() => new Map(users.map((u) => [u.uid ?? u.docId, u])), [users]);

    if (results.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                <FileSpreadsheet className="w-12 h-12 mb-3 opacity-40" />
                <p>ไม่พบข้อมูลแบบประเมิน</p>
            </div>
        );
    }

    return (
        <div className="divide-y divide-gray-100">
            {results.map((r, i) => {
                const user = userMap.get(r.docId);
                const isExpanded = expandedId === (r.docId ?? String(i));

                const confArr: number[] = Array.isArray(r.confidence) ? r.confidence : [];
                const satArr: number[] = Array.isArray(r.satisfaction) ? r.satisfaction : [];
                const confAvg = confArr.length > 0 ? (confArr.reduce((a, b) => a + b, 0) / confArr.length).toFixed(1) : "—";
                const satAvg = satArr.length > 0 ? (satArr.reduce((a, b) => a + b, 0) / satArr.length).toFixed(1) : "—";

                return (
                    <div key={r.docId ?? i}>
                        <button
                            onClick={() => setExpandedId(isExpanded ? null : (r.docId ?? String(i)))}
                            className="w-full flex items-center gap-4 px-4 py-3 text-left hover:bg-blue-50/30 transition-colors"
                        >
                            <span className="text-gray-400 text-sm w-8">{i + 1}</span>
                            <span className="font-medium text-gray-800 min-w-[140px] truncate">{user?.displayName ?? r.docId ?? "—"}</span>
                            <span className="text-gray-500 text-sm min-w-[180px] truncate">{user?.email ?? ""}</span>
                            <div className="flex items-center gap-4 ml-auto">
                                <div className="text-center">
                                    <p className="text-xs text-gray-400">ความมั่นใจ</p>
                                    <RatingBar value={confAvg} max={5} />
                                </div>
                                <div className="text-center">
                                    <p className="text-xs text-gray-400">ความพึงพอใจ</p>
                                    <RatingBar value={satAvg} max={5} />
                                </div>
                            </div>
                            <span className="text-gray-400 text-xs">{formatTimestamp(r.completedAt)}</span>
                            {isExpanded ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                        </button>

                        {isExpanded && (
                            <div className="bg-gray-50/50 px-6 pb-4 space-y-4">
                                {/* Confidence */}
                                <div>
                                    <h4 className="text-sm font-semibold text-[#2D8CBA] mb-2">ส่วนที่ 1: ความมั่นใจ</h4>
                                    <div className="space-y-2">
                                        {confidenceQuestions.map((q, qi) => (
                                            <div key={qi} className="flex items-center gap-3 text-sm">
                                                <span className="text-gray-500 w-5 text-right shrink-0">{qi + 1}.</span>
                                                <span className="text-gray-700 flex-1">{q}</span>
                                                <div className="flex gap-1 shrink-0">
                                                    {[1, 2, 3, 4, 5].map((n) => (
                                                        <span
                                                            key={n}
                                                            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${confArr[qi] === n
                                                                ? "bg-[#2D8CBA] text-white"
                                                                : "bg-gray-100 text-gray-300"
                                                                }`}
                                                        >
                                                            {n}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Satisfaction */}
                                <div>
                                    <h4 className="text-sm font-semibold text-[#E98223] mb-2">ส่วนที่ 2: ความพึงพอใจ</h4>
                                    <div className="space-y-2">
                                        {satisfactionQuestions.map((q, qi) => (
                                            <div key={qi} className="flex items-center gap-3 text-sm">
                                                <span className="text-gray-500 w-5 text-right shrink-0">{qi + 1}.</span>
                                                <span className="text-gray-700 flex-1">{q}</span>
                                                <div className="flex gap-1 shrink-0">
                                                    {[1, 2, 3, 4, 5].map((n) => (
                                                        <span
                                                            key={n}
                                                            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${satArr[qi] === n
                                                                ? "bg-[#E98223] text-white"
                                                                : "bg-gray-100 text-gray-300"
                                                                }`}
                                                        >
                                                            {n}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Comment */}
                                {r.comment && (
                                    <div>
                                        <h4 className="text-sm font-semibold text-gray-700 mb-1">💬 ข้อเสนอแนะ</h4>
                                        <p className="text-sm text-gray-600 bg-white rounded-lg p-3 border border-gray-100">{r.comment}</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

/* ========== Rating Bar ========== */
function RatingBar({ value, max }: { value: string; max: number }) {
    if (value === "—") return <span className="text-gray-400 text-sm">—</span>;
    const num = Number.parseFloat(value);
    const pct = (num / max) * 100;
    const barColor = pct >= 80 ? "bg-emerald-500" : pct >= 60 ? "bg-amber-500" : "bg-rose-500";

    return (
        <div className="flex items-center gap-1.5">
            <div className="w-14 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${barColor}`} style={{ width: `${pct}%` }} />
            </div>
            <span className="text-xs font-medium text-gray-700">{value}</span>
        </div>
    );
}
