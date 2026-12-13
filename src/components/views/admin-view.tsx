"use client";

import { useI18n, ml } from "@/lib/i18n";
import {
  useMembers,
  useAllPages,
  useNews,
  useSettings,
  useStats,
  useRegistry,
  useRegistryStats,
  useAdminComplaints,
  useActivityLog,
  type Member,
  type CmsPage,
  type NewsArticle,
  type RegistryItem,
  type ComplaintItem,
  type ActivityLogItem,
} from "@/lib/api";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import ReactMarkdown from "react-markdown";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";
import {
  LayoutDashboard,
  Users,
  FileText,
  Newspaper,
  Settings as SettingsIcon,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Save,
  Eye,
  ShieldCheck,
  Star,
  MapPin,
  Building2,
  Globe,
  Search,
  KeyRound,
  Activity,
  BarChart3,
  MessageSquare,
  Database,
  TrendingUp,
  X,
  AlertCircle,
  Clock,
  CheckCircle2,
  XCircle,
  Filter,
  Download,
  Mail,
  Phone,
  Calendar,
  User as UserIcon,
  Landmark,
  PlusCircle,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { useEffect, useState } from "react";

// ============================================================================
// Multilingual helpers
// ============================================================================
type ML = { id: string; en: string; ar: string };
const emptyML: ML = { id: "", en: "", ar: "" };

function parseML(s: string | null | undefined): ML {
  if (!s) return { ...emptyML };
  try {
    const o = JSON.parse(s);
    if (o && typeof o === "object") {
      return { id: o.id || "", en: o.en || "", ar: o.ar || "" };
    }
  } catch {
    /* ignore */
  }
  return { ...emptyML };
}
function toMLString(o: ML): string {
  return JSON.stringify(o);
}

// ============================================================================
// Date helpers
// ============================================================================
function isoToDate(iso: string | null | undefined): string {
  if (!iso) return "";
  try {
    return new Date(iso).toISOString().slice(0, 10);
  } catch {
    return "";
  }
}
function isoToDateTimeLocal(iso: string | null | undefined): string {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  } catch {
    return "";
  }
}
function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
function formatDate(iso: string | null | undefined, locale: string): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleDateString(
      locale === "ar" ? "ar" : "id-ID",
      { year: "numeric", month: "short", day: "numeric" }
    );
  } catch {
    return "—";
  }
}
function timeAgo(iso: string | null | undefined): string {
  if (!iso) return "—";
  try {
    const d = new Date(iso);
    const diff = Date.now() - d.getTime();
    const sec = Math.floor(diff / 1000);
    if (sec < 60) return "just now";
    const min = Math.floor(sec / 60);
    if (min < 60) return `${min}m ago`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr}h ago`;
    const day = Math.floor(hr / 24);
    if (day < 30) return `${day}d ago`;
    const mo = Math.floor(day / 30);
    if (mo < 12) return `${mo}mo ago`;
    return `${Math.floor(mo / 12)}y ago`;
  } catch {
    return "—";
  }
}

// ============================================================================
// Chart color palette (NO blue / indigo)
// ============================================================================
const CHART = {
  emerald: "#10b981",
  gold: "#f59e0b",
  teal: "#14b8a6",
  amber: "#f97316",
  rose: "#f43f5e",
  sand: "#d4a373",
};

// ============================================================================
// LOGIN SCREEN
// ============================================================================
function LoginCard({ onSuccess }: { onSuccess: () => void }) {
  const { t } = useI18n();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (res.ok) {
        toast.success(t("admin.login") + " ✓");
        onSuccess();
      } else {
        toast.error(t("admin.loginError"));
      }
    } catch {
      toast.error(t("admin.loginError"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md space-y-4">
        <Card className="border-emerald-500/30 shadow-xl">
          <CardHeader className="text-center space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <CardTitle className="text-2xl text-emerald-700 dark:text-emerald-400">
              {t("admin.title")}
            </CardTitle>
            <CardDescription>{t("admin.login")}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="u">{t("admin.username")}</Label>
                <Input
                  id="u"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  autoFocus
                  autoComplete="username"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="p">{t("admin.password")}</Label>
                <Input
                  id="p"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                {loading ? "…" : t("admin.login")}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-900/50">
          <CardContent className="py-4">
            <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-semibold text-sm mb-1">
              <KeyRound className="h-4 w-4" />
              Demo Credentials
            </div>
            <div className="text-amber-700 dark:text-amber-400 text-sm font-mono">
              {t("admin.username")}: <b>admin</b> · {t("admin.password")}: <b>mura2024</b>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ============================================================================
// ML INPUTS — 3 fields (ID / EN / AR)
// ============================================================================
function MLInputs({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
}: {
  label: string;
  value: ML;
  onChange: (m: ML) => void;
  multiline?: boolean;
  rows?: number;
}) {
  const langs: {
    k: keyof ML;
    name: string;
    dir: "ltr" | "rtl";
    font?: string;
  }[] = [
    { k: "id", name: "Indonesia", dir: "ltr" },
    { k: "en", name: "English", dir: "ltr" },
    { k: "ar", name: "العربية", dir: "rtl", font: "font-arabic" },
  ];
  return (
    <div className="space-y-2">
      <Label className="text-sm font-semibold">{label}</Label>
      <div className="grid gap-3 md:grid-cols-3">
        {langs.map((l) => (
          <div key={l.k} className="space-y-1.5">
            <Label className="text-xs text-muted-foreground uppercase tracking-wide">
              {l.name}
            </Label>
            {multiline ? (
              <Textarea
                dir={l.dir}
                rows={rows}
                value={value[l.k]}
                onChange={(e) => onChange({ ...value, [l.k]: e.target.value })}
                className={`resize-y ${l.font || ""}`}
              />
            ) : (
              <Input
                dir={l.dir}
                value={value[l.k]}
                onChange={(e) => onChange({ ...value, [l.k]: e.target.value })}
                className={l.font || ""}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// BADGES
// ============================================================================
function TypeBadge({ type }: { type: Member["type"] | RegistryItem["type"] }) {
  const map: Record<string, string> = {
    PPIU: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    PIHK: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
    BPW: "bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30",
  };
  return <Badge variant="outline" className={map[type] || ""}>{type}</Badge>;
}
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    active: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    suspended: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
    inactive: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300 border-zinc-500/30",
    published: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    draft: "bg-zinc-500/15 text-zinc-700 dark:text-zinc-300 border-zinc-500/30",
  };
  return <Badge variant="outline" className={map[status] || ""}>{status}</Badge>;
}

function ComplaintStatusBadge({ status }: { status: string }) {
  const { t } = useI18n();
  const map: Record<string, { cls: string; key: string }> = {
    received: { cls: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30", key: "admin.received" },
    in_progress: { cls: "bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30", key: "admin.inProgress" },
    resolved: { cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30", key: "admin.resolved" },
    rejected: { cls: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30", key: "admin.rejected" },
  };
  const entry = map[status] || { cls: "", key: status };
  return <Badge variant="outline" className={entry.cls}>{t(entry.key)}</Badge>;
}

// ============================================================================
// ENHANCED DASHBOARD SECTION (analytics + activity feed + quick actions)
// ============================================================================
function DashboardSection({ onNavigate }: { onNavigate: (s: string) => void }) {
  const { t, locale } = useI18n();
  const { data: stats, isLoading: statsLoading } = useStats();
  const { data: regStats, isLoading: regLoading } = useRegistryStats();
  const { data: complaints, isLoading: cmpLoading } = useAdminComplaints();
  const { data: activity, isLoading: actLoading } = useActivityLog();

  const colorMap: Record<string, string> = {
    emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    teal: "bg-teal-500/10 text-teal-600 dark:text-teal-400",
    amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    rose: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    gold: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  };

  // Row 1: MURA stats
  const muraCards = [
    { label: `${t("admin.total")} · ${t("admin.members")}`, value: stats?.total ?? 0, icon: Users, color: "emerald" },
    { label: t("admin.active"), value: stats?.active ?? 0, icon: ShieldCheck, color: "teal" },
    { label: "PPIU", value: stats?.ppiu ?? 0, icon: Building2, color: "emerald" },
    { label: "PIHK", value: stats?.pihk ?? 0, icon: Building2, color: "amber" },
    { label: "BPW", value: stats?.bpw ?? 0, icon: Building2, color: "teal" },
    { label: t("registry.total"), value: stats?.provinces ?? 0, icon: MapPin, color: "amber" },
  ];

  // Row 2: Kemenag Registry + Complaints
  const cmpTotal = complaints?.length ?? 0;
  const cmpNew = (complaints || []).filter((c) => c.status === "received").length;
  const cmpInProgress = (complaints || []).filter((c) => c.status === "in_progress").length;
  const cmpResolved = (complaints || []).filter((c) => c.status === "resolved").length;

  const opsCards = [
    { label: t("admin.totalRegistry"), value: regStats?.total ?? 0, icon: Database, color: "emerald", target: "registry" },
    { label: t("registry.active"), value: regStats?.active ?? 0, icon: Landmark, color: "teal", target: "registry" },
    { label: t("admin.totalComplaints"), value: cmpTotal, icon: MessageSquare, color: "amber", target: "complaints" },
    { label: t("admin.newComplaints"), value: cmpNew, icon: AlertCircle, color: "rose", target: "complaints" },
  ];

  // Chart data
  const memberTypeData = [
    { name: "PPIU", value: stats?.ppiu ?? 0, fill: CHART.emerald },
    { name: "PIHK", value: stats?.pihk ?? 0, fill: CHART.gold },
    { name: "BPW", value: stats?.bpw ?? 0, fill: CHART.teal },
  ];
  const provinceData = (regStats?.byProvince || [])
    .slice(0, 8)
    .map((p) => ({ name: p.province, value: p.count }));
  const complaintStatusData = [
    { name: t("admin.received"), value: cmpNew, fill: CHART.amber },
    { name: t("admin.inProgress"), value: cmpInProgress, fill: CHART.teal },
    { name: t("admin.resolved"), value: cmpResolved, fill: CHART.emerald },
    { name: t("admin.rejected"), value: (complaints || []).filter((c) => c.status === "rejected").length, fill: CHART.rose },
  ].filter((d) => d.value > 0);

  const quickActions = [
    { k: "members", label: t("admin.add") + " " + t("admin.members"), icon: Users, color: "emerald" },
    { k: "pages", label: t("admin.add") + " " + t("admin.pages"), icon: FileText, color: "teal" },
    { k: "news", label: t("admin.add") + " " + t("admin.news"), icon: Newspaper, color: "amber" },
    { k: "complaints", label: t("admin.complaints"), icon: MessageSquare, color: "rose" },
    { k: "registry", label: t("admin.registry"), icon: Database, color: "emerald" },
    { k: "activity", label: t("admin.activity"), icon: Activity, color: "teal" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
            {t("admin.dashboard")}
          </h2>
          <p className="text-muted-foreground text-sm">
            MURA CMS · Multilingual (ID / EN / AR) · {t("admin.analytics")}
          </p>
        </div>
        <Badge variant="outline" className="border-emerald-500/30 text-emerald-700 dark:text-emerald-400">
          <ShieldCheck className="h-3.5 w-3.5 me-1.5" />
          Administrator
        </Badge>
      </div>

      {/* Row 1 — MURA stats */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Users className="h-4 w-4 text-emerald-600" />
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            MURA · {t("admin.members")}
          </h3>
        </div>
        <div className="grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {statsLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-24 rounded-xl" />
              ))
            : muraCards.map((c, i) => {
                const Icon = c.icon;
                return (
                  <Card key={i} className="overflow-hidden">
                    <CardContent className="p-4 space-y-2.5">
                      <div
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${colorMap[c.color]}`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold leading-none">{c.value}</div>
                        <div className="text-xs text-muted-foreground mt-1.5 leading-tight">{c.label}</div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
        </div>
      </div>

      {/* Row 2 — Operations */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Database className="h-4 w-4 text-amber-600" />
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Kemenag Registry · {t("admin.complaints")}
          </h3>
        </div>
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
          {(regLoading || cmpLoading)
            ? Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-24 rounded-xl" />
              ))
            : opsCards.map((c, i) => {
                const Icon = c.icon;
                return (
                  <button
                    key={i}
                    onClick={() => onNavigate(c.target)}
                    className="text-start"
                  >
                    <Card className="overflow-hidden hover:border-emerald-500/40 hover:shadow-md transition-all h-full">
                      <CardContent className="p-4 space-y-2.5">
                        <div
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${colorMap[c.color]}`}
                        >
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold leading-none">{c.value}</div>
                          <div className="text-xs text-muted-foreground mt-1.5 leading-tight">{c.label}</div>
                        </div>
                      </CardContent>
                    </Card>
                  </button>
                );
              })}
        </div>
      </div>

      {/* Analytics charts */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <BarChart3 className="h-4 w-4 text-emerald-600" />
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            {t("admin.analytics")}
          </h3>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Bar chart: members by type */}
          <Card className="lg:col-span-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Users className="h-4 w-4 text-emerald-600" />
                {t("admin.members")} · PPIU / PIHK / BPW
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div dir="ltr" style={{ width: "100%", height: 220 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={memberTypeData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} opacity={0.5} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                    <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" allowDecimals={false} />
                    <Tooltip
                      cursor={{ fill: "rgba(16,185,129,0.06)" }}
                      contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 12 }}
                    />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                      {memberTypeData.map((entry, idx) => (
                        <Cell key={idx} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Horizontal bar: registry by province */}
          <Card className="lg:col-span-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <MapPin className="h-4 w-4 text-teal-600" />
                {t("registry.byProvince")} · Top 8
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div dir="ltr" style={{ width: "100%", height: 220 }}>
                {provinceData.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-xs text-muted-foreground">
                    {t("admin.noActivity")}
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      layout="vertical"
                      data={provinceData}
                      margin={{ top: 4, right: 12, left: 8, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" horizontal={false} opacity={0.5} />
                      <XAxis type="number" tick={{ fontSize: 11 }} stroke="#94a3b8" allowDecimals={false} />
                      <YAxis
                        type="category"
                        dataKey="name"
                        tick={{ fontSize: 10 }}
                        stroke="#94a3b8"
                        width={90}
                      />
                      <Tooltip
                        cursor={{ fill: "rgba(20,184,166,0.06)" }}
                        contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 12 }}
                      />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]} fill={CHART.teal} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Donut: complaints by status */}
          <Card className="lg:col-span-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-amber-600" />
                {t("admin.complaints")} · Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div dir="ltr" style={{ width: "100%", height: 220 }}>
                {complaintStatusData.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-xs text-muted-foreground">
                    {t("admin.noActivity")}
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={complaintStatusData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={2}
                      >
                        {complaintStatusData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 12 }}
                      />
                      <Legend
                        iconType="circle"
                        wrapperStyle={{ fontSize: 11 }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Recent activity */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2 flex-row items-center justify-between space-y-0">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Activity className="h-4 w-4 text-emerald-600" />
              {t("admin.recentActivity")}
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs"
              onClick={() => onNavigate("activity")}
            >
              {t("admin.viewAll")}
              <ArrowRight className="h-3.5 w-3.5 ms-1 rtl:rotate-180" />
            </Button>
          </CardHeader>
          <CardContent>
            {actLoading ? (
              <div className="space-y-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-10 w-full" />
                ))}
              </div>
            ) : (activity || []).length === 0 ? (
              <div className="py-8 text-center text-sm text-muted-foreground">
                <Activity className="h-8 w-8 mx-auto mb-2 opacity-40" />
                {t("admin.noActivity")}
              </div>
            ) : (
              <ScrollArea className="h-[260px] pe-2">
                <div className="space-y-1">
                  {(activity || []).slice(0, 10).map((a) => (
                    <ActivityRow key={a.id} item={a} compact />
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>

        {/* Quick actions */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <PlusCircle className="h-4 w-4 text-amber-600" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              {quickActions.map((q) => {
                const Icon = q.icon;
                return (
                  <Button
                    key={q.k}
                    variant="outline"
                    size="sm"
                    onClick={() => onNavigate(q.k)}
                    className="justify-start h-10 hover:border-emerald-500/50 hover:bg-emerald-500/5"
                  >
                    <Icon className={`h-4 w-4 ${q.color === "rose" ? "text-rose-600" : q.color === "amber" ? "text-amber-600" : q.color === "teal" ? "text-teal-600" : "text-emerald-600"}`} />
                    <span className="text-xs">{q.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 ms-auto opacity-50 rtl:rotate-180" />
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ============================================================================
// Activity row — reused in dashboard + activity section
// ============================================================================
function actionColor(action: string): { bg: string; text: string; bar: string } {
  switch (action) {
    case "created":
      return { bg: "bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400", bar: "bg-emerald-500" };
    case "updated":
      return { bg: "bg-amber-500/10", text: "text-amber-600 dark:text-amber-400", bar: "bg-amber-500" };
    case "deleted":
      return { bg: "bg-rose-500/10", text: "text-rose-600 dark:text-rose-400", bar: "bg-rose-500" };
    case "login":
      return { bg: "bg-teal-500/10", text: "text-teal-600 dark:text-teal-400", bar: "bg-teal-500" };
    default:
      return { bg: "bg-zinc-500/10", text: "text-zinc-600 dark:text-zinc-400", bar: "bg-zinc-500" };
  }
}
function ActionIcon({ action, className }: { action: string; className?: string }) {
  const c = actionColor(action);
  switch (action) {
    case "created":
      return <Plus className={`h-4 w-4 ${c.text} ${className || ""}`} />;
    case "updated":
      return <Pencil className={`h-4 w-4 ${c.text} ${className || ""}`} />;
    case "deleted":
      return <Trash2 className={`h-4 w-4 ${c.text} ${className || ""}`} />;
    case "login":
      return <ShieldCheck className={`h-4 w-4 ${c.text} ${className || ""}`} />;
    default:
      return <Activity className={`h-4 w-4 ${c.text} ${className || ""}`} />;
  }
}
function ActivityRow({ item, compact = false }: { item: ActivityLogItem; compact?: boolean }) {
  const c = actionColor(item.action);
  return (
    <div className={`flex items-start gap-3 ${compact ? "py-1.5 px-2 rounded-md hover:bg-muted/50" : "py-3"}`}>
      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${c.bg}`}>
        <ActionIcon action={item.action} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge
            variant="outline"
            className={`text-[10px] uppercase tracking-wide ${c.text} border-current/20`}
          >
            {item.action}
          </Badge>
          <span className="text-xs font-medium text-foreground">{item.entity}</span>
          {item.detail && (
            <span className="text-xs text-muted-foreground truncate">
              · {item.detail}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          <span>{timeAgo(item.createdAt)}</span>
          {item.actor && (
            <>
              <span>·</span>
              <span className="truncate">{item.actor}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MEMBERS SECTION (CRUD)
// ============================================================================
type MemberForm = {
  name: string;
  type: Member["type"];
  licenseNumber: string;
  city: string;
  province: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  logo: string;
  rating: number;
  status: Member["status"];
  featured: boolean;
  joinDate: string;
};

function MembersSection() {
  const { t } = useI18n();
  const qc = useQueryClient();
  const { data: members, isLoading } = useMembers();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Member | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState<MemberForm>({
    name: "",
    type: "PPIU",
    licenseNumber: "",
    city: "",
    province: "",
    address: "",
    phone: "",
    email: "",
    website: "",
    logo: "",
    rating: 0,
    status: "active",
    featured: false,
    joinDate: "",
  });
  const [descML, setDescML] = useState<ML>(emptyML);

  function openCreate() {
    setEditing(null);
    setForm({
      name: "",
      type: "PPIU",
      licenseNumber: "",
      city: "",
      province: "",
      address: "",
      phone: "",
      email: "",
      website: "",
      logo: "",
      rating: 0,
      status: "active",
      featured: false,
      joinDate: "",
    });
    setDescML(emptyML);
    setDialogOpen(true);
  }

  function openEdit(m: Member) {
    setEditing(m);
    setForm({
      name: m.name,
      type: m.type,
      licenseNumber: m.licenseNumber || "",
      city: m.city || "",
      province: m.province || "",
      address: m.address || "",
      phone: m.phone || "",
      email: m.email || "",
      website: m.website || "",
      logo: m.logo || "",
      rating: m.rating,
      status: m.status,
      featured: m.featured,
      joinDate: isoToDate(m.joinDate),
    });
    setDescML(parseML(m.description));
    setDialogOpen(true);
  }

  async function save() {
    if (!form.name.trim()) {
      toast.error("Name required");
      return;
    }
    setSaving(true);
    const payload = {
      ...form,
      rating: Number(form.rating),
      description: toMLString(descML),
    };
    try {
      const url = editing ? `/api/members/${editing.id}` : "/api/members";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        toast.success(
          (editing ? t("admin.edit") : t("admin.add")) + " ✓"
        );
        setDialogOpen(false);
        qc.invalidateQueries({ queryKey: ["members"] });
        qc.invalidateQueries({ queryKey: ["stats"] });
        qc.invalidateQueries({ queryKey: ["activity-log"] });
      } else {
        toast.error("Error saving member");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/members/${deleteId}`, { method: "DELETE" });
      if (res.ok) {
        toast.success(t("admin.delete") + " ✓");
        qc.invalidateQueries({ queryKey: ["members"] });
        qc.invalidateQueries({ queryKey: ["stats"] });
        qc.invalidateQueries({ queryKey: ["activity-log"] });
      } else {
        toast.error("Error deleting");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  }

  const filtered = (members || []).filter(
    (m) =>
      !search ||
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      (m.city || "").toLowerCase().includes(search.toLowerCase()) ||
      (m.licenseNumber || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
            {t("admin.members")}
          </h2>
          <p className="text-muted-foreground text-sm">
            PPIU · PIHK · BPW — {members?.length ?? 0} total
          </p>
        </div>
        <Button
          onClick={openCreate}
          className="bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          <Plus className="h-4 w-4" />
          {t("admin.add")}
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("admin.search")}
          className="ps-9"
        />
      </div>

      <Card>
        <CardContent className="p-0">
          <ScrollArea className="h-[60vh]">
            {isLoading ? (
              <div className="p-4 space-y-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground text-sm">
                {t("members.empty")}
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>City</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-center">Rating</TableHead>
                    <TableHead className="text-end">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((m) => (
                    <TableRow key={m.id}>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          {m.featured && (
                            <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                          )}
                          {m.name}
                        </div>
                      </TableCell>
                      <TableCell>
                        <TypeBadge type={m.type} />
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {m.city || "—"}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={m.status} />
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="inline-flex items-center gap-1 text-sm">
                          <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
                          {m.rating}
                        </span>
                      </TableCell>
                      <TableCell className="text-end">
                        <div className="inline-flex gap-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => openEdit(m)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setDeleteId(m.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Member editor dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-3xl max-h-[92vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-emerald-700 dark:text-emerald-400">
              {editing ? t("admin.edit") : t("admin.add")} · {t("admin.members")}
            </DialogTitle>
            <DialogDescription>
              Fill in member details. Description supports 3 languages.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Name *</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Type</Label>
                <Select
                  value={form.type}
                  onValueChange={(v) =>
                    setForm({ ...form, type: v as Member["type"] })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PPIU">PPIU</SelectItem>
                    <SelectItem value="PIHK">PIHK</SelectItem>
                    <SelectItem value="BPW">BPW</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="space-y-1.5">
                <Label>License No.</Label>
                <Input
                  value={form.licenseNumber}
                  onChange={(e) =>
                    setForm({ ...form, licenseNumber: e.target.value })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>City</Label>
                <Input
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Province</Label>
                <Input
                  value={form.province}
                  onChange={(e) =>
                    setForm({ ...form, province: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Address</Label>
              <Input
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Website</Label>
                <Input
                  value={form.website}
                  onChange={(e) =>
                    setForm({ ...form, website: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Logo URL</Label>
                <Input
                  value={form.logo}
                  onChange={(e) => setForm({ ...form, logo: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Rating (0–5)</Label>
                <Input
                  type="number"
                  min={0}
                  max={5}
                  step={0.1}
                  value={form.rating}
                  onChange={(e) =>
                    setForm({ ...form, rating: Number(e.target.value) })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Join Date</Label>
                <Input
                  type="date"
                  value={form.joinDate}
                  onChange={(e) =>
                    setForm({ ...form, joinDate: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) =>
                    setForm({ ...form, status: v as Member["status"] })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-3 pt-6">
                <Switch
                  checked={form.featured}
                  onCheckedChange={(c) => setForm({ ...form, featured: c })}
                />
                <Label>Featured member</Label>
              </div>
            </div>

            <Separator />

            <MLInputs
              label="Description (Multilingual)"
              value={descML}
              onChange={setDescML}
              multiline
              rows={4}
            />
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              disabled={saving}
            >
              {t("admin.cancel")}
            </Button>
            <Button
              onClick={save}
              disabled={saving}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Save className="h-4 w-4" />
              {saving ? "…" : t("admin.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirm */}
      <AlertDialog
        open={!!deleteId}
        onOpenChange={(o) => !o && setDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("admin.delete")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("admin.confirmDelete")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>
              {t("admin.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={deleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? "…" : t("admin.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

// ============================================================================
// PAGES SECTION (CMS — WordPress-like)
// ============================================================================
type PageForm = {
  slug: string;
  menuOrder: number;
  showInMenu: boolean;
  status: CmsPage["status"];
  layout: string;
  featuredImage: string;
};

function PagesSection() {
  const { t } = useI18n();
  const qc = useQueryClient();
  const { data: pages, isLoading } = useAllPages();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<CmsPage | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [previewLang, setPreviewLang] = useState<"id" | "en" | "ar">("id");
  const [slugTouched, setSlugTouched] = useState(false);

  const [form, setForm] = useState<PageForm>({
    slug: "",
    menuOrder: 0,
    showInMenu: false,
    status: "draft",
    layout: "default",
    featuredImage: "",
  });
  const [titleML, setTitleML] = useState<ML>(emptyML);
  const [excerptML, setExcerptML] = useState<ML>(emptyML);
  const [contentML, setContentML] = useState<ML>(emptyML);

  function openCreate() {
    setEditing(null);
    setForm({
      slug: "",
      menuOrder: 0,
      showInMenu: false,
      status: "draft",
      layout: "default",
      featuredImage: "",
    });
    setTitleML(emptyML);
    setExcerptML(emptyML);
    setContentML(emptyML);
    setSlugTouched(false);
    setPreviewLang("id");
    setDialogOpen(true);
  }

  function openEdit(p: CmsPage) {
    setEditing(p);
    setForm({
      slug: p.slug,
      menuOrder: p.menuOrder,
      showInMenu: p.showInMenu,
      status: p.status,
      layout: p.layout || "default",
      featuredImage: p.featuredImage || "",
    });
    setTitleML(parseML(p.title));
    setExcerptML(parseML(p.excerpt));
    setContentML(parseML(p.content));
    setSlugTouched(true);
    setPreviewLang("id");
    setDialogOpen(true);
  }

  // Auto-suggest slug from ID title
  useEffect(() => {
    if (!slugTouched && titleML.id) {
      setForm((f) => ({ ...f, slug: slugify(titleML.id) }));
    }
  }, [titleML.id, slugTouched]);

  async function save() {
    if (!form.slug.trim()) {
      toast.error("Slug required");
      return;
    }
    if (!titleML.id && !titleML.en && !titleML.ar) {
      toast.error("Title required (at least one language)");
      return;
    }
    setSaving(true);
    const payload = {
      slug: form.slug,
      title: toMLString(titleML),
      excerpt: toMLString(excerptML),
      content: toMLString(contentML),
      featuredImage: form.featuredImage || null,
      status: form.status,
      showInMenu: form.showInMenu,
      menuOrder: Number(form.menuOrder),
      layout: form.layout,
    };
    try {
      const url = editing ? `/api/pages/${editing.slug}` : "/api/pages";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        toast.success(
          (editing ? t("admin.edit") : t("admin.add")) + " ✓"
        );
        setDialogOpen(false);
        qc.invalidateQueries({ queryKey: ["pages"] });
        qc.invalidateQueries({ queryKey: ["activity-log"] });
      } else {
        const err = await res.json().catch(() => ({}));
        toast.error(err.error || "Error saving page");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteSlug) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/pages/${deleteSlug}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success(t("admin.delete") + " ✓");
        qc.invalidateQueries({ queryKey: ["pages"] });
        qc.invalidateQueries({ queryKey: ["activity-log"] });
      } else {
        toast.error("Error deleting");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setDeleting(false);
      setDeleteSlug(null);
    }
  }

  const langs: { k: "id" | "en" | "ar"; name: string; dir: "ltr" | "rtl"; font?: string }[] = [
    { k: "id", name: "ID", dir: "ltr" },
    { k: "en", name: "EN", dir: "ltr" },
    { k: "ar", name: "AR", dir: "rtl", font: "font-arabic" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
            {t("admin.pages")}
          </h2>
          <p className="text-muted-foreground text-sm">
            CMS Pages · {pages?.length ?? 0} total
          </p>
        </div>
        <Button
          onClick={openCreate}
          className="bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          <Plus className="h-4 w-4" />
          {t("admin.add")}
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <ScrollArea className="h-[60vh]">
            {isLoading ? (
              <div className="p-4 space-y-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : (pages || []).length === 0 ? (
              <div className="p-8 text-center text-muted-foreground text-sm">
                No pages yet.
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Slug</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-center">Menu</TableHead>
                    <TableHead className="text-center">Order</TableHead>
                    <TableHead className="text-end">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(pages || []).map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">
                        {ml(p.title, "id") || ml(p.title, "en") || p.slug}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground font-mono">
                        /{p.slug}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={p.status} />
                      </TableCell>
                      <TableCell className="text-center">
                        {p.showInMenu ? (
                          <Badge variant="outline" className="text-emerald-600 border-emerald-500/30">
                            ✓
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell className="text-center text-sm">
                        {p.menuOrder}
                      </TableCell>
                      <TableCell className="text-end">
                        <div className="inline-flex gap-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => openEdit(p)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setDeleteSlug(p.slug)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Page editor dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-5xl max-h-[92vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-emerald-700 dark:text-emerald-400">
              {editing ? t("admin.edit") : t("admin.add")} · {t("admin.pages")}
            </DialogTitle>
            <DialogDescription>
              WordPress-like page editor. Title, excerpt, and content support
              ID / EN / AR.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5">
            {/* Meta row */}
            <div className="grid gap-3 md:grid-cols-3">
              <div className="space-y-1.5 md:col-span-1">
                <Label>Slug *</Label>
                <Input
                  value={form.slug}
                  onChange={(e) => {
                    setForm({ ...form, slug: e.target.value });
                    setSlugTouched(true);
                  }}
                  placeholder="about-mura"
                  className="font-mono"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) =>
                    setForm({ ...form, status: v as CmsPage["status"] })
                  }
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="published">{t("admin.published")}</SelectItem>
                    <SelectItem value="draft">{t("admin.draft")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Layout</Label>
                <Select
                  value={form.layout}
                  onValueChange={(v) => setForm({ ...form, layout: v })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default</SelectItem>
                    <SelectItem value="full">Full Width</SelectItem>
                    <SelectItem value="sidebar">With Sidebar</SelectItem>
                    <SelectItem value="landing">Landing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Menu Order</Label>
                <Input
                  type="number"
                  value={form.menuOrder}
                  onChange={(e) =>
                    setForm({ ...form, menuOrder: Number(e.target.value) })
                  }
                />
              </div>
              <div className="flex items-center gap-3 pt-6 md:col-span-1">
                <Switch
                  checked={form.showInMenu}
                  onCheckedChange={(c) =>
                    setForm({ ...form, showInMenu: c })
                  }
                />
                <Label>Show in menu</Label>
              </div>
              <div className="space-y-1.5 md:col-span-1">
                <Label>Featured Image URL</Label>
                <Input
                  value={form.featuredImage}
                  onChange={(e) =>
                    setForm({ ...form, featuredImage: e.target.value })
                  }
                  placeholder="/mura/..."
                />
              </div>
            </div>

            <Separator />

            <MLInputs
              label="Title (Multilingual)"
              value={titleML}
              onChange={setTitleML}
            />

            <MLInputs
              label="Excerpt (Multilingual)"
              value={excerptML}
              onChange={setExcerptML}
              multiline
              rows={2}
            />

            <Separator />

            {/* Markdown content editor with live preview */}
            <div className="space-y-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <Label className="text-sm font-semibold">
                  Content (Markdown · Multilingual)
                </Label>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Preview:</span>
                  <Tabs
                    value={previewLang}
                    onValueChange={(v) => setPreviewLang(v as "id" | "en" | "ar")}
                  >
                    <TabsList className="h-8">
                      {langs.map((l) => (
                        <TabsTrigger key={l.k} value={l.k} className="text-xs px-2">
                          {l.name}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>
              </div>

              <div className="grid gap-3 lg:grid-cols-2">
                {/* Editor: 3 textareas */}
                <div className="space-y-2">
                  {langs.map((l) => (
                    <div key={l.k} className="space-y-1">
                      <Label className="text-xs text-muted-foreground uppercase">
                        {l.name} Content
                      </Label>
                      <Textarea
                        dir={l.dir}
                        rows={8}
                        value={contentML[l.k]}
                        onChange={(e) =>
                          setContentML({
                            ...contentML,
                            [l.k]: e.target.value,
                          })
                        }
                        className={`resize-y font-mono text-sm ${l.font || ""}`}
                        placeholder="# Heading&#10;Write **markdown** here…"
                      />
                    </div>
                  ))}
                </div>

                {/* Live preview */}
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                    <Eye className="h-3 w-3" /> Preview · {previewLang.toUpperCase()}
                  </Label>
                  <div className="min-h-[16rem] rounded-md border border-emerald-500/20 bg-emerald-500/[0.02] p-4 overflow-y-auto max-h-[40vh]">
                    <div
                      className="prose-mura max-w-none"
                      dir={previewLang === "ar" ? "rtl" : "ltr"}
                    >
                      {contentML[previewLang] ? (
                        <ReactMarkdown>
                          {contentML[previewLang]}
                        </ReactMarkdown>
                      ) : (
                        <span className="text-muted-foreground text-sm">
                          Nothing to preview yet.
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              disabled={saving}
            >
              {t("admin.cancel")}
            </Button>
            <Button
              onClick={save}
              disabled={saving}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Save className="h-4 w-4" />
              {saving ? "…" : t("admin.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!deleteSlug}
        onOpenChange={(o) => !o && setDeleteSlug(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("admin.delete")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("admin.confirmDelete")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>
              {t("admin.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={deleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? "…" : t("admin.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

// ============================================================================
// NEWS SECTION (CRUD)
// ============================================================================
type NewsForm = {
  slug: string;
  category: string;
  coverImage: string;
  status: string;
  publishedAt: string;
};

function NewsSection() {
  const { t } = useI18n();
  const qc = useQueryClient();
  const { data: news, isLoading } = useNews();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<NewsArticle | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [previewLang, setPreviewLang] = useState<"id" | "en" | "ar">("id");
  const [slugTouched, setSlugTouched] = useState(false);

  const [form, setForm] = useState<NewsForm>({
    slug: "",
    category: "umum",
    coverImage: "",
    status: "published",
    publishedAt: "",
  });
  const [titleML, setTitleML] = useState<ML>(emptyML);
  const [excerptML, setExcerptML] = useState<ML>(emptyML);
  const [contentML, setContentML] = useState<ML>(emptyML);

  function openCreate() {
    setEditing(null);
    setForm({
      slug: "",
      category: "umum",
      coverImage: "",
      status: "published",
      publishedAt: isoToDateTimeLocal(new Date().toISOString()),
    });
    setTitleML(emptyML);
    setExcerptML(emptyML);
    setContentML(emptyML);
    setSlugTouched(false);
    setPreviewLang("id");
    setDialogOpen(true);
  }

  function openEdit(n: NewsArticle) {
    setEditing(n);
    setForm({
      slug: n.slug,
      category: n.category || "umum",
      coverImage: n.coverImage || "",
      status: n.status || "published",
      publishedAt: isoToDateTimeLocal(n.publishedAt),
    });
    setTitleML(parseML(n.title));
    setExcerptML(parseML(n.excerpt));
    setContentML(parseML(n.content));
    setSlugTouched(true);
    setPreviewLang("id");
    setDialogOpen(true);
  }

  useEffect(() => {
    if (!slugTouched && titleML.id) {
      setForm((f) => ({ ...f, slug: slugify(titleML.id) }));
    }
  }, [titleML.id, slugTouched]);

  async function save() {
    if (!form.slug.trim()) {
      toast.error("Slug required");
      return;
    }
    setSaving(true);
    const payload = {
      slug: form.slug,
      title: toMLString(titleML),
      excerpt: toMLString(excerptML),
      content: toMLString(contentML),
      coverImage: form.coverImage || null,
      category: form.category,
      status: form.status,
      publishedAt: form.publishedAt || new Date().toISOString(),
    };
    try {
      const url = editing ? `/api/news/${editing.slug}` : "/api/news";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        toast.success(
          (editing ? t("admin.edit") : t("admin.add")) + " ✓"
        );
        setDialogOpen(false);
        qc.invalidateQueries({ queryKey: ["news"] });
        qc.invalidateQueries({ queryKey: ["stats"] });
        qc.invalidateQueries({ queryKey: ["activity-log"] });
      } else {
        const err = await res.json().catch(() => ({}));
        toast.error(err.error || "Error saving news");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteSlug) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/news/${deleteSlug}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success(t("admin.delete") + " ✓");
        qc.invalidateQueries({ queryKey: ["news"] });
        qc.invalidateQueries({ queryKey: ["stats"] });
        qc.invalidateQueries({ queryKey: ["activity-log"] });
      } else {
        toast.error("Error deleting");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setDeleting(false);
      setDeleteSlug(null);
    }
  }

  const langs: { k: "id" | "en" | "ar"; name: string; dir: "ltr" | "rtl"; font?: string }[] = [
    { k: "id", name: "ID", dir: "ltr" },
    { k: "en", name: "EN", dir: "ltr" },
    { k: "ar", name: "AR", dir: "rtl", font: "font-arabic" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
            {t("admin.news")}
          </h2>
          <p className="text-muted-foreground text-sm">
            News articles · {news?.length ?? 0} total
          </p>
        </div>
        <Button
          onClick={openCreate}
          className="bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          <Plus className="h-4 w-4" />
          {t("admin.add")}
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <ScrollArea className="h-[60vh]">
            {isLoading ? (
              <div className="p-4 space-y-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-full" />
                ))}
              </div>
            ) : (news || []).length === 0 ? (
              <div className="p-8 text-center text-muted-foreground text-sm">
                No news articles yet.
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Cover</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Published</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-end">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(news || []).map((n) => (
                    <TableRow key={n.id}>
                      <TableCell>
                        {n.coverImage ? (
                          <img
                            src={n.coverImage}
                            alt=""
                            className="h-10 w-14 rounded object-cover"
                          />
                        ) : (
                          <div className="h-10 w-14 rounded bg-muted flex items-center justify-center">
                            <Newspaper className="h-4 w-4 text-muted-foreground" />
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="font-medium max-w-xs truncate">
                        {ml(n.title, "id") || ml(n.title, "en") || n.slug}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-amber-700 border-amber-500/30">
                          {n.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {n.publishedAt
                          ? new Date(n.publishedAt).toLocaleDateString()
                          : "—"}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={n.status} />
                      </TableCell>
                      <TableCell className="text-end">
                        <div className="inline-flex gap-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => openEdit(n)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setDeleteSlug(n.slug)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      {/* News editor dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-5xl max-h-[92vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-emerald-700 dark:text-emerald-400">
              {editing ? t("admin.edit") : t("admin.add")} · {t("admin.news")}
            </DialogTitle>
            <DialogDescription>
              News article editor. Title, excerpt, content support ID / EN / AR.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Slug *</Label>
                <Input
                  value={form.slug}
                  onChange={(e) => {
                    setForm({ ...form, slug: e.target.value });
                    setSlugTouched(true);
                  }}
                  className="font-mono"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Input
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) => setForm({ ...form, status: v })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="published">{t("admin.published")}</SelectItem>
                    <SelectItem value="draft">{t("admin.draft")}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <Label>Published At</Label>
                <Input
                  type="datetime-local"
                  value={form.publishedAt}
                  onChange={(e) =>
                    setForm({ ...form, publishedAt: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Cover Image URL</Label>
              <Input
                value={form.coverImage}
                onChange={(e) =>
                  setForm({ ...form, coverImage: e.target.value })
                }
                placeholder="/mura/news-1.png"
              />
            </div>

            <Separator />

            <MLInputs label="Title (Multilingual)" value={titleML} onChange={setTitleML} />
            <MLInputs
              label="Excerpt (Multilingual)"
              value={excerptML}
              onChange={setExcerptML}
              multiline
              rows={2}
            />

            <Separator />

            {/* Markdown content with live preview */}
            <div className="space-y-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <Label className="text-sm font-semibold">
                  Content (Markdown · Multilingual)
                </Label>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Preview:</span>
                  <Tabs
                    value={previewLang}
                    onValueChange={(v) => setPreviewLang(v as "id" | "en" | "ar")}
                  >
                    <TabsList className="h-8">
                      {langs.map((l) => (
                        <TabsTrigger key={l.k} value={l.k} className="text-xs px-2">
                          {l.name}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>
              </div>

              <div className="grid gap-3 lg:grid-cols-2">
                <div className="space-y-2">
                  {langs.map((l) => (
                    <div key={l.k} className="space-y-1">
                      <Label className="text-xs text-muted-foreground uppercase">
                        {l.name} Content
                      </Label>
                      <Textarea
                        dir={l.dir}
                        rows={8}
                        value={contentML[l.k]}
                        onChange={(e) =>
                          setContentML({
                            ...contentML,
                            [l.k]: e.target.value,
                          })
                        }
                        className={`resize-y font-mono text-sm ${l.font || ""}`}
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground uppercase flex items-center gap-1">
                    <Eye className="h-3 w-3" /> Preview · {previewLang.toUpperCase()}
                  </Label>
                  <div className="min-h-[16rem] rounded-md border border-emerald-500/20 bg-emerald-500/[0.02] p-4 overflow-y-auto max-h-[40vh]">
                    <div
                      className="prose-mura max-w-none"
                      dir={previewLang === "ar" ? "rtl" : "ltr"}
                    >
                      {contentML[previewLang] ? (
                        <ReactMarkdown>
                          {contentML[previewLang]}
                        </ReactMarkdown>
                      ) : (
                        <span className="text-muted-foreground text-sm">
                          Nothing to preview yet.
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              disabled={saving}
            >
              {t("admin.cancel")}
            </Button>
            <Button
              onClick={save}
              disabled={saving}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Save className="h-4 w-4" />
              {saving ? "…" : t("admin.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!deleteSlug}
        onOpenChange={(o) => !o && setDeleteSlug(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("admin.delete")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("admin.confirmDelete")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>
              {t("admin.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={deleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? "…" : t("admin.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

// ============================================================================
// SETTINGS SECTION
// ============================================================================
type SettingsForm = {
  phone: string;
  email: string;
  whatsapp: string;
};

function SettingsSection() {
  const { t } = useI18n();
  const qc = useQueryClient();
  const { data: settings, isLoading } = useSettings();

  const [nameML, setNameML] = useState<ML>(emptyML);
  const [shortNameML, setShortNameML] = useState<ML>(emptyML);
  const [taglineML, setTaglineML] = useState<ML>(emptyML);
  const [addressML, setAddressML] = useState<ML>(emptyML);
  const [single, setSingle] = useState<SettingsForm>({
    phone: "",
    email: "",
    whatsapp: "",
  });
  const [saving, setSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Load settings into form once
  useEffect(() => {
    if (settings && !loaded) {
      setNameML(parseML(settings.name));
      setShortNameML(parseML(settings.shortName));
      setTaglineML(parseML(settings.tagline));
      setAddressML(parseML(settings.address));
      setSingle({
        phone: settings.phone || "",
        email: settings.email || "",
        whatsapp: settings.whatsapp || "",
      });
      setLoaded(true);
    }
  }, [settings, loaded]);

  async function save() {
    setSaving(true);
    const payload = {
      site: {
        name: toMLString(nameML),
        shortName: toMLString(shortNameML),
        tagline: toMLString(taglineML),
        address: toMLString(addressML),
        phone: single.phone,
        email: single.email,
        whatsapp: single.whatsapp,
      },
    };
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        toast.success(t("admin.save") + " ✓");
        qc.invalidateQueries({ queryKey: ["settings"] });
        qc.invalidateQueries({ queryKey: ["activity-log"] });
      } else {
        toast.error("Error saving settings");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
          {t("admin.settings")}
        </h2>
        <p className="text-muted-foreground text-sm">
          Site-wide settings. Multilingual fields support ID / EN / AR.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Globe className="h-5 w-5 text-emerald-600" />
            Site Identity
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <MLInputs label="Site Name" value={nameML} onChange={setNameML} />
          <MLInputs label="Short Name" value={shortNameML} onChange={setShortNameML} />
          <MLInputs
            label="Tagline"
            value={taglineML}
            onChange={setTaglineML}
            multiline
            rows={2}
          />
          <MLInputs
            label="Address"
            value={addressML}
            onChange={setAddressML}
            multiline
            rows={2}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Building2 className="h-5 w-5 text-emerald-600" />
            Contact
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="space-y-1.5">
              <Label>Phone</Label>
              <Input
                value={single.phone}
                onChange={(e) => setSingle({ ...single, phone: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input
                type="email"
                value={single.email}
                onChange={(e) => setSingle({ ...single, email: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>WhatsApp</Label>
              <Input
                value={single.whatsapp}
                onChange={(e) =>
                  setSingle({ ...single, whatsapp: e.target.value })
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-emerald-500/[0.03] border-emerald-500/20">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-emerald-600" />
            Admin User
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3 text-sm">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <div className="font-semibold">admin</div>
              <div className="text-muted-foreground">Administrator · full access</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button
          onClick={save}
          disabled={saving}
          className="bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          <Save className="h-4 w-4" />
          {saving ? "…" : t("admin.save")}
        </Button>
      </div>
    </div>
  );
}

// ============================================================================
// REGISTRY SECTION (Kemenag Registry CRUD)
// ============================================================================
type RegistryForm = {
  name: string;
  type: RegistryItem["type"];
  licenseNumber: string;
  city: string;
  province: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  status: string;
  licenseYear: string;
  isMuraMember: boolean;
};

function RegistrySection() {
  const { t, locale } = useI18n();
  const qc = useQueryClient();
  const { data: items, isLoading } = useRegistry();
  const { data: regStats } = useRegistryStats();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<RegistryItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterProvince, setFilterProvince] = useState<string>("all");

  const [form, setForm] = useState<RegistryForm>({
    name: "",
    type: "PPIU",
    licenseNumber: "",
    city: "",
    province: "",
    address: "",
    phone: "",
    email: "",
    website: "",
    status: "active",
    licenseYear: "",
    isMuraMember: false,
  });

  const provinces = Array.from(
    new Set((items || []).map((i) => i.province).filter(Boolean) as string[])
  ).sort();

  function openCreate() {
    setEditing(null);
    setForm({
      name: "",
      type: "PPIU",
      licenseNumber: "",
      city: "",
      province: "",
      address: "",
      phone: "",
      email: "",
      website: "",
      status: "active",
      licenseYear: String(new Date().getFullYear()),
      isMuraMember: false,
    });
    setDialogOpen(true);
  }

  function openEdit(r: RegistryItem) {
    setEditing(r);
    setForm({
      name: r.name,
      type: r.type,
      licenseNumber: r.licenseNumber || "",
      city: r.city || "",
      province: r.province || "",
      address: r.address || "",
      phone: r.phone || "",
      email: r.email || "",
      website: r.website || "",
      status: r.status || "active",
      licenseYear: r.licenseYear ? String(r.licenseYear) : "",
      isMuraMember: r.isMuraMember,
    });
    setDialogOpen(true);
  }

  async function save() {
    if (!form.name.trim()) {
      toast.error("Name required");
      return;
    }
    setSaving(true);
    const payload = {
      ...form,
      licenseYear: form.licenseYear ? Number(form.licenseYear) : null,
    };
    try {
      const url = editing ? `/api/registry/${editing.id}` : "/api/registry";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        toast.success((editing ? t("admin.edit") : t("admin.add")) + " ✓");
        setDialogOpen(false);
        qc.invalidateQueries({ queryKey: ["registry"] });
        qc.invalidateQueries({ queryKey: ["registry-stats"] });
        qc.invalidateQueries({ queryKey: ["activity-log"] });
      } else {
        toast.error("Error saving registry entry");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/registry/${deleteId}`, { method: "DELETE" });
      if (res.ok) {
        toast.success(t("admin.delete") + " ✓");
        qc.invalidateQueries({ queryKey: ["registry"] });
        qc.invalidateQueries({ queryKey: ["registry-stats"] });
        qc.invalidateQueries({ queryKey: ["activity-log"] });
      } else {
        toast.error("Error deleting");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  }

  const filtered = (items || []).filter((r) => {
    if (search) {
      const q = search.toLowerCase();
      if (
        !r.name.toLowerCase().includes(q) &&
        !(r.licenseNumber || "").toLowerCase().includes(q) &&
        !(r.city || "").toLowerCase().includes(q)
      )
        return false;
    }
    if (filterType !== "all" && r.type !== filterType) return false;
    if (filterStatus !== "all" && r.status !== filterStatus) return false;
    if (filterProvince !== "all" && r.province !== filterProvince) return false;
    return true;
  });

  const statCards = [
    { label: t("registry.total"), value: regStats?.total ?? 0, icon: Database, color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
    { label: "PPIU", value: regStats?.ppiu ?? 0, icon: Building2, color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
    { label: "PIHK", value: regStats?.pihk ?? 0, icon: Building2, color: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
    { label: t("registry.active"), value: regStats?.active ?? 0, icon: ShieldCheck, color: "bg-teal-500/10 text-teal-600 dark:text-teal-400" },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
            <Landmark className="h-6 w-6" />
            {t("admin.registry")}
          </h2>
          <p className="text-muted-foreground text-sm">
            Kemenag RI · {t("registry.dataSource")} · {items?.length ?? 0} total
          </p>
        </div>
        <Button
          onClick={openCreate}
          className="bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          <Plus className="h-4 w-4" />
          {t("admin.add")}
        </Button>
      </div>

      {/* Stat row */}
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
        {statCards.map((c, i) => {
          const Icon = c.icon;
          return (
            <Card key={i}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${c.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl font-bold leading-none">{c.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{c.label}</div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <Filter className="h-4 w-4" />
            {t("registry.search") && "Filter"}
          </div>
          <div className="grid gap-3 md:grid-cols-4">
            <div className="relative md:col-span-1">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("registry.search")}
                className="ps-9"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t("registry.filter.type")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("registry.filter.type")} — All</SelectItem>
                <SelectItem value="PPIU">PPIU</SelectItem>
                <SelectItem value="PIHK">PIHK</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterProvince} onValueChange={setFilterProvince}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t("registry.filter.province")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("registry.filter.province")} — All</SelectItem>
                {provinces.map((p) => (
                  <SelectItem key={p} value={p}>{p}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t("registry.filter.status")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("registry.filter.status")} — All</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <ScrollArea className="h-[55vh]">
            {isLoading ? (
              <div className="p-4 space-y-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-8 text-center text-muted-foreground text-sm">
                No registry entries found.
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>License</TableHead>
                    <TableHead>City / Province</TableHead>
                    <TableHead className="text-center">Year</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-center">MURA</TableHead>
                    <TableHead className="text-end">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-medium max-w-[220px]">
                        <div className="truncate">{r.name}</div>
                      </TableCell>
                      <TableCell>
                        <TypeBadge type={r.type} />
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground font-mono">
                        {r.licenseNumber || "—"}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 opacity-50" />
                          <span className="truncate max-w-[160px]">
                            {[r.city, r.province].filter(Boolean).join(", ") || "—"}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-center text-sm">
                        {r.licenseYear || "—"}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={r.status} />
                      </TableCell>
                      <TableCell className="text-center">
                        {r.isMuraMember ? (
                          <Badge variant="outline" className="text-emerald-700 border-emerald-500/30 bg-emerald-500/10">
                            <ShieldCheck className="h-3 w-3 me-1" />
                            {t("registry.viewMura")}
                          </Badge>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell className="text-end">
                        <div className="inline-flex gap-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => openEdit(r)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setDeleteId(r.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Editor dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-3xl max-h-[92vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
              <Landmark className="h-5 w-5" />
              {editing ? t("admin.edit") : t("admin.add")} · {t("admin.registry")}
            </DialogTitle>
            <DialogDescription>
              Kemenag Registry entry (PPIU/PIHK). Separate from MURA members.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1.5 md:col-span-2">
                <Label>Name *</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="PT Example Tour"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Type</Label>
                <Select
                  value={form.type}
                  onValueChange={(v) => setForm({ ...form, type: v as RegistryItem["type"] })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PPIU">PPIU</SelectItem>
                    <SelectItem value="PIHK">PIHK</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>{t("registry.license")}</Label>
                <Input
                  value={form.licenseNumber}
                  onChange={(e) => setForm({ ...form, licenseNumber: e.target.value })}
                  placeholder="KMA-xxx"
                />
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="space-y-1.5">
                <Label>City</Label>
                <Input
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Province</Label>
                <Input
                  value={form.province}
                  onChange={(e) => setForm({ ...form, province: e.target.value })}
                  placeholder="DKI Jakarta"
                />
              </div>
              <div className="space-y-1.5">
                <Label>{t("registry.year")}</Label>
                <Input
                  type="number"
                  value={form.licenseYear}
                  onChange={(e) => setForm({ ...form, licenseYear: e.target.value })}
                  placeholder="2024"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Address</Label>
              <Textarea
                rows={2}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Website</Label>
                <Input
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>
            </div>

            <Separator />

            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1.5">
                <Label>Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) => setForm({ ...form, status: v })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="suspended">Suspended</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-3 pt-6">
                <Switch
                  checked={form.isMuraMember}
                  onCheckedChange={(c) => setForm({ ...form, isMuraMember: c })}
                />
                <Label>{t("registry.viewMura")}</Label>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              disabled={saving}
            >
              {t("admin.cancel")}
            </Button>
            <Button
              onClick={save}
              disabled={saving}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Save className="h-4 w-4" />
              {saving ? "…" : t("admin.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={!!deleteId}
        onOpenChange={(o) => !o && setDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("admin.delete")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("admin.confirmDelete")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>
              {t("admin.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              disabled={deleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? "…" : t("admin.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

// ============================================================================
// COMPLAINTS SECTION
// ============================================================================
function ComplaintsSection() {
  const { t, locale } = useI18n();
  const qc = useQueryClient();
  const { data: complaints, isLoading } = useAdminComplaints();

  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [detail, setDetail] = useState<ComplaintItem | null>(null);
  const [updating, setUpdating] = useState(false);

  const filtered = (complaints || []).filter(
    (c) => filterStatus === "all" || c.status === filterStatus
  );

  const cmpTotal = complaints?.length ?? 0;
  const cmpNew = (complaints || []).filter((c) => c.status === "received").length;
  const cmpInProgress = (complaints || []).filter((c) => c.status === "in_progress").length;
  const cmpResolved = (complaints || []).filter((c) => c.status === "resolved").length;

  const statCards = [
    { label: t("admin.totalComplaints"), value: cmpTotal, icon: MessageSquare, color: "bg-amber-500/10 text-amber-600 dark:text-amber-400" },
    { label: t("admin.newComplaints"), value: cmpNew, icon: AlertCircle, color: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
    { label: t("admin.inProgress"), value: cmpInProgress, icon: Clock, color: "bg-teal-500/10 text-teal-600 dark:text-teal-400" },
    { label: t("admin.resolved"), value: cmpResolved, icon: CheckCircle2, color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  ];

  async function updateStatus(id: string, status: string) {
    setUpdating(true);
    try {
      const res = await fetch(`/api/admin/complaints/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        toast.success(t("admin.save") + " ✓");
        qc.invalidateQueries({ queryKey: ["admin-complaints"] });
        qc.invalidateQueries({ queryKey: ["activity-log"] });
        // Update local detail
        setDetail((d) => (d && d.id === id ? { ...d, status } : d));
      } else {
        toast.error("Error updating status");
      }
    } catch {
      toast.error("Network error");
    } finally {
      setUpdating(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
            <MessageSquare className="h-6 w-6" />
            {t("admin.complaints")}
          </h2>
          <p className="text-muted-foreground text-sm">
            Pilgrim complaints workflow · {complaints?.length ?? 0} total
          </p>
        </div>
        <div className="w-full sm:w-48">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="received">{t("admin.received")}</SelectItem>
              <SelectItem value="in_progress">{t("admin.inProgress")}</SelectItem>
              <SelectItem value="resolved">{t("admin.resolved")}</SelectItem>
              <SelectItem value="rejected">{t("admin.rejected")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid gap-3 grid-cols-2 md:grid-cols-4">
        {statCards.map((c, i) => {
          const Icon = c.icon;
          return (
            <Card key={i}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${c.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl font-bold leading-none">{c.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{c.label}</div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* List */}
      {isLoading ? (
        <div className="grid gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            <MessageSquare className="h-10 w-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm">No complaints found.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-3">
          {filtered.map((c) => (
            <Card
              key={c.id}
              className="hover:border-emerald-500/40 hover:shadow-sm transition-all cursor-pointer"
              onClick={() => setDetail(c)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
                      <UserIcon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold truncate">{c.pilgrimName}</span>
                        {c.category && (
                          <Badge variant="outline" className="text-amber-700 border-amber-500/30 bg-amber-500/5 text-xs">
                            {c.category}
                          </Badge>
                        )}
                        <ComplaintStatusBadge status={c.status} />
                      </div>
                      <div className="text-sm font-medium mt-1 truncate">{c.subject}</div>
                      <div className="text-xs text-muted-foreground mt-1 flex items-center gap-3 flex-wrap">
                        {c.memberName && (
                          <span className="inline-flex items-center gap-1">
                            <Building2 className="h-3 w-3" />
                            {c.memberName}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {formatDate(c.createdAt, locale)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="shrink-0">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Detail dialog */}
      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="sm:max-w-2xl max-h-[92vh] overflow-y-auto">
          {detail && (
            <>
              <DialogHeader>
                <DialogTitle className="text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  {t("admin.complaintDetail")}
                </DialogTitle>
                <DialogDescription>
                  Submitted {formatDate(detail.createdAt, locale)}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                {/* Subject + status */}
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Subject</div>
                    <div className="font-semibold text-lg">{detail.subject}</div>
                  </div>
                  <ComplaintStatusBadge status={detail.status} />
                </div>

                {detail.category && (
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Category</div>
                    <Badge variant="outline" className="text-amber-700 border-amber-500/30 bg-amber-500/5">
                      {detail.category}
                    </Badge>
                  </div>
                )}

                <Separator />

                {/* Pilgrim info */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground uppercase tracking-wide">Pilgrim</div>
                    <div className="text-sm font-medium flex items-center gap-2">
                      <UserIcon className="h-4 w-4 text-emerald-600" />
                      {detail.pilgrimName}
                    </div>
                  </div>
                  {detail.memberName && (
                    <div className="space-y-1">
                      <div className="text-xs text-muted-foreground uppercase tracking-wide">Member / Operator</div>
                      <div className="text-sm font-medium flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-emerald-600" />
                        {detail.memberName}
                      </div>
                    </div>
                  )}
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground uppercase tracking-wide">Email</div>
                    <a
                      href={`mailto:${detail.email}`}
                      className="text-sm flex items-center gap-2 text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      <Mail className="h-4 w-4" />
                      {detail.email}
                    </a>
                  </div>
                  {detail.phone && (
                    <div className="space-y-1">
                      <div className="text-xs text-muted-foreground uppercase tracking-wide">Phone</div>
                      <a
                        href={`tel:${detail.phone}`}
                        className="text-sm flex items-center gap-2 text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        <Phone className="h-4 w-4" />
                        {detail.phone}
                      </a>
                    </div>
                  )}
                </div>

                <Separator />

                {/* Message */}
                <div className="space-y-1.5">
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">Message</div>
                  <div className="rounded-lg border bg-muted/30 p-4 text-sm whitespace-pre-wrap leading-relaxed">
                    {detail.message}
                  </div>
                </div>

                <Separator />

                {/* Status update */}
                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Update Status</Label>
                  <div className="flex items-center gap-2">
                    <Select
                      value={detail.status}
                      onValueChange={(v) => updateStatus(detail.id, v)}
                      disabled={updating}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="received">{t("admin.received")}</SelectItem>
                        <SelectItem value="in_progress">{t("admin.inProgress")}</SelectItem>
                        <SelectItem value="resolved">{t("admin.resolved")}</SelectItem>
                        <SelectItem value="rejected">{t("admin.rejected")}</SelectItem>
                      </SelectContent>
                    </Select>
                    {updating && (
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-emerald-500/30 border-t-emerald-600 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Changes are saved automatically and logged to the activity feed.
                  </p>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setDetail(null)}>
                  {t("admin.cancel")}
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ============================================================================
// ACTIVITY LOG SECTION
// ============================================================================
function ActivitySection() {
  const { t } = useI18n();
  const { data: logs, isLoading } = useActivityLog();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
          <Activity className="h-6 w-6" />
          {t("admin.activity")}
        </h2>
        <p className="text-muted-foreground text-sm">
          Audit trail · last 30 events across all entities
        </p>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-3 flex-wrap text-xs">
        <div className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          <span className="text-muted-foreground">created</span>
        </div>
        <div className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
          <span className="text-muted-foreground">updated</span>
        </div>
        <div className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
          <span className="text-muted-foreground">deleted</span>
        </div>
        <div className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-teal-500" />
          <span className="text-muted-foreground">login</span>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <ScrollArea className="h-[65vh]">
            {isLoading ? (
              <div className="p-4 space-y-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <Skeleton key={i} className="h-12 w-full" />
                ))}
              </div>
            ) : (logs || []).length === 0 ? (
              <div className="py-16 text-center text-muted-foreground">
                <Activity className="h-12 w-12 mx-auto mb-3 opacity-40" />
                <p className="text-sm">{t("admin.noActivity")}</p>
              </div>
            ) : (
              <div className="p-2">
                {(logs || []).map((item) => (
                  <ActivityRow key={item.id} item={item} />
                ))}
              </div>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}

// ============================================================================
// MAIN ADMIN VIEW
// ============================================================================
type Section = "dashboard" | "members" | "registry" | "pages" | "news" | "complaints" | "activity" | "settings";

export function AdminView() {
  const { t, dir } = useI18n();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [section, setSection] = useState<Section>("dashboard");
  const [loggingOut, setLoggingOut] = useState(false);

  // Check auth on mount
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/auth");
        const data = await res.json();
        if (active) setAuthed(!!data.authenticated);
      } catch {
        if (active) setAuthed(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  async function logout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth?action=logout", { method: "POST" });
      toast.success(t("admin.logout") + " ✓");
      setAuthed(false);
      setSection("dashboard");
    } catch {
      toast.error("Error");
    } finally {
      setLoggingOut(false);
    }
  }

  if (authed === null) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-emerald-500/30 border-t-emerald-600" />
          <p className="text-muted-foreground text-sm">{t("common.loading")}</p>
        </div>
      </div>
    );
  }

  if (!authed) {
    return <LoginCard onSuccess={() => setAuthed(true)} />;
  }

  const navItems: { k: Section; label: string; icon: typeof Users; group?: string }[] = [
    { k: "dashboard", label: t("admin.dashboard"), icon: LayoutDashboard },
    { k: "members", label: t("admin.members"), icon: Users },
    { k: "registry", label: t("admin.registry"), icon: Database },
    { k: "pages", label: t("admin.pages"), icon: FileText },
    { k: "news", label: t("admin.news"), icon: Newspaper },
    { k: "complaints", label: t("admin.complaints"), icon: MessageSquare },
    { k: "activity", label: t("admin.activity"), icon: Activity },
    { k: "settings", label: t("admin.settings"), icon: SettingsIcon },
  ];

  return (
    <div dir={dir} className="min-h-[70vh]">
      {/* Header bar */}
      <div className="border-b border-emerald-500/15 bg-emerald-500/[0.03] backdrop-blur sticky top-0 z-30">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="font-bold text-emerald-700 dark:text-emerald-400 leading-tight">
                {t("admin.title")}
              </div>
              <div className="text-xs text-muted-foreground leading-tight">
                MURA CMS · Command Center
              </div>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={logout}
            disabled={loggingOut}
            className="border-emerald-500/30 text-emerald-700 hover:bg-emerald-500/10 dark:text-emerald-400"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">{t("admin.logout")}</span>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Mobile tabs */}
        <div className="md:hidden mb-4">
          <Tabs value={section} onValueChange={(v) => setSection(v as Section)}>
            <TabsList className="w-full overflow-x-auto flex-nowrap h-auto">
              {navItems.map((n) => {
                const Icon = n.icon;
                return (
                  <TabsTrigger key={n.k} value={n.k} className="gap-1.5 shrink-0">
                    <Icon className="h-4 w-4" />
                    <span className="text-xs">{n.label}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </div>

        <div className="flex gap-6">
          {/* Desktop sidebar */}
          <aside className="hidden md:block w-56 shrink-0">
            <nav className="sticky top-20 space-y-1">
              {navItems.map((n) => {
                const Icon = n.icon;
                const active = section === n.k;
                return (
                  <button
                    key={n.k}
                    onClick={() => setSection(n.k)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "text-foreground hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-400"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {n.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Content */}
          <main className="flex-1 min-w-0">
            {section === "dashboard" && (
              <DashboardSection onNavigate={(s) => setSection(s as Section)} />
            )}
            {section === "members" && <MembersSection />}
            {section === "registry" && <RegistrySection />}
            {section === "pages" && <PagesSection />}
            {section === "news" && <NewsSection />}
            {section === "complaints" && <ComplaintsSection />}
            {section === "activity" && <ActivitySection />}
            {section === "settings" && <SettingsSection />}
          </main>
        </div>
      </div>
    </div>
  );
}
