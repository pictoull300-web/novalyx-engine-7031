import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { authClient } from "@/lib/auth";
import { useCustomer } from "autumn-js/react";
import {
  Shield, Award, Download, FileText, LogOut, Music, ChevronRight, Calendar, Hash,
} from "lucide-react";

interface License {
  id: string;
  certificateNumber: string;
  planId: string;
  licenseType: string;
  validFrom: string;
  validUntil: string | null;
  isActive: boolean;
  generatedAt: string;
}

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { data: session, isPending } = authClient.useSession();
  const { data: customer } = useCustomer();
  const [licenses, setLicenses] = useState<License[]>([]);
  const [generating, setGenerating] = useState(false);

  const activePlan = customer?.subscriptions?.[0]?.planId ?? "free";
  const planLabels: Record<string, string> = {
    free: "Free",
    basic: "Basic — Personal",
    pro: "Pro — Commercial",
    elite: "Elite — Agency",
  };

  useEffect(() => {
    if (!isPending && !session) {
      setLocation("/sign-in");
      return;
    }
    if (session) {
      fetch("/api/licenses/mine", { credentials: "include" })
        .then((r) => r.json())
        .then((data) => Array.isArray(data) && setLicenses(data))
        .catch(() => {});
    }
  }, [session, isPending]);

  const generateCertificate = async () => {
    setGenerating(true);
    try {
      const res = await fetch("/api/licenses/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ planId: activePlan }),
      });
      if (res.ok) {
        const license = await res.json();
        setLicenses((prev) => [license, ...prev]);
      }
    } catch {
    } finally {
      setGenerating(false);
    }
  };

  const handleSignOut = async () => {
    await authClient.signOut();
    setLocation("/");
  };

  if (isPending) {
    return (
      <div className="min-h-screen bg-royal-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-royal-black">
      <Header />

      <main className="pt-16">
        <section className="py-12 mx-auto max-w-7xl px-6">
          {/* Welcome */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold/60 mb-1 font-body">Dashboard</p>
              <h1 className="font-display text-3xl md:text-4xl text-foreground">
                Welcome, <span className="text-gold">{session?.user?.name || "User"}</span>
              </h1>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <LogOut size={14} />
              Sign Out
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 flex items-center justify-center border border-gold/20">
                  <Shield size={16} className="text-gold" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gold/40">Current Plan</p>
                  <p className="text-sm font-semibold text-foreground">{planLabels[activePlan] || activePlan}</p>
                </div>
              </div>
              {activePlan === "free" ? (
                <Link href="/pricing">
                  <span className="inline-flex items-center gap-1 text-xs text-gold hover:text-gold-light transition-colors">
                    Upgrade <ChevronRight size={10} />
                  </span>
                </Link>
              ) : (
                <p className="text-xs text-green-500">Active</p>
              )}
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 flex items-center justify-center border border-gold/20">
                  <Award size={16} className="text-gold" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gold/40">Certificates</p>
                  <p className="text-sm font-semibold text-foreground">{licenses.length} Generated</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 flex items-center justify-center border border-gold/20">
                  <Music size={16} className="text-gold" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gold/40">Access</p>
                  <p className="text-sm font-semibold text-foreground">
                    {activePlan === "free" ? "10 Free Remixes" : "50+ Master Tracks"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* License Generator */}
          <div className="glass-card p-8 mb-12 gold-border-gradient">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl text-foreground mb-2">
                  License <span className="text-gold">Generator</span>
                </h2>
                <p className="text-sm text-muted-foreground max-w-lg">
                  Generate a Commercial Usage Certificate tied to your account. 
                  The PDF includes your name, plan tier, and validity period.
                </p>
              </div>
              <button
                onClick={generateCertificate}
                disabled={generating || activePlan === "free"}
                className="shrink-0 flex items-center gap-2 px-6 py-3 bg-gold text-royal-black font-semibold text-sm hover:bg-gold-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {generating ? (
                  <span className="w-4 h-4 border-2 border-royal-black/30 border-t-royal-black rounded-full animate-spin" />
                ) : (
                  <>
                    <FileText size={14} />
                    Generate Certificate
                  </>
                )}
              </button>
            </div>
            {activePlan === "free" && (
              <p className="mt-4 text-xs text-gold/60">
                Subscribe to a paid plan to generate commercial usage certificates.
              </p>
            )}
          </div>

          {/* Licenses History */}
          <div className="glass-card overflow-hidden">
            <div className="p-6 border-b border-gold/10">
              <h3 className="font-display text-xl text-foreground">Your Certificates</h3>
            </div>

            {licenses.length === 0 ? (
              <div className="p-12 text-center">
                <Award size={32} className="mx-auto text-gold/20 mb-4" />
                <p className="text-muted-foreground text-sm">No certificates generated yet</p>
              </div>
            ) : (
              <div className="divide-y divide-gold/5">
                {licenses.map((lic) => (
                  <div key={lic.id} className="p-6 flex flex-col md:flex-row items-start md:items-center gap-4 hover:bg-white/[0.01] transition-colors">
                    <div className="w-10 h-10 flex items-center justify-center border border-gold/20 shrink-0">
                      <FileText size={16} className="text-gold" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground flex items-center gap-2">
                        <Hash size={12} className="text-gold/40" />
                        {lic.certificateNumber}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {planLabels[lic.planId] || lic.planId} — {lic.licenseType}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar size={10} />
                        {new Date(lic.generatedAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                      </span>
                      <span className={`px-2 py-0.5 ${lic.isActive ? "text-green-400 border-green-400/20 border" : "text-red-400 border-red-400/20 border"}`}>
                        {lic.isActive ? "Active" : "Expired"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <Link href="/vault">
              <div className="glass-card p-6 group cursor-pointer hover:gold-glow transition-all duration-500">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex items-center justify-center border border-gold/20 text-gold">
                    <Download size={20} />
                  </div>
                  <div>
                    <h3 className="text-foreground font-medium">Licensing Vault</h3>
                    <p className="text-xs text-muted-foreground">Browse & stream master tracks</p>
                  </div>
                  <ChevronRight size={16} className="ml-auto text-gold/40 group-hover:text-gold group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </Link>

            <Link href="/shop">
              <div className="glass-card p-6 group cursor-pointer hover:gold-glow transition-all duration-500">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex items-center justify-center border border-gold/20 text-gold">
                    <Music size={20} />
                  </div>
                  <div>
                    <h3 className="text-foreground font-medium">4K Audio Pack</h3>
                    <p className="text-xs text-muted-foreground">Buy lifetime license on Shopify</p>
                  </div>
                  <ChevronRight size={16} className="ml-auto text-gold/40 group-hover:text-gold group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
