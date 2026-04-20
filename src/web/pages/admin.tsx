import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/header";
import { authClient } from "@/lib/auth";
import {
  BarChart3, Users, Music, Award, Settings, RefreshCw,
  TrendingUp, Database, Shield,
} from "lucide-react";

interface Stats {
  totalTracks: number;
  freeTracks: number;
  premiumTracks: number;
  totalLicenses: number;
  activeLicenses: number;
}

export default function Admin() {
  const [, setLocation] = useLocation();
  const { data: session, isPending } = authClient.useSession();
  const [stats, setStats] = useState<Stats | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "tracks" | "settings">("overview");

  useEffect(() => {
    if (!isPending && !session) {
      setLocation("/sign-in");
      return;
    }
    fetchStats();
  }, [session, isPending]);

  const fetchStats = () => {
    fetch("/api/admin/stats", { credentials: "include" })
      .then((r) => r.json())
      .then((data) => setStats(data))
      .catch(() => {});
  };

  const seedTracks = async () => {
    setSeeding(true);
    try {
      await fetch("/api/admin/seed", { method: "POST" });
      fetchStats();
    } catch {
    } finally {
      setSeeding(false);
    }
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
        <div className="mx-auto max-w-7xl px-6 py-12">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold/60 mb-1 font-body">Admin Panel</p>
              <h1 className="font-display text-3xl text-foreground">
                Control <span className="text-gold">Center</span>
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={fetchStats}
                className="flex items-center gap-2 px-4 py-2 border border-gold/20 text-sm text-muted-foreground hover:text-foreground hover:border-gold/40 transition-colors"
              >
                <RefreshCw size={14} />
                Refresh
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 mb-8 border-b border-gold/10">
            {[
              { id: "overview" as const, label: "Overview", icon: <BarChart3 size={14} /> },
              { id: "tracks" as const, label: "Audio Library", icon: <Music size={14} /> },
              { id: "settings" as const, label: "Settings", icon: <Settings size={14} /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm transition-colors border-b-2 -mb-px ${
                  activeTab === tab.id
                    ? "border-gold text-gold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* Stats cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    icon: <Music size={18} />,
                    label: "Total Tracks",
                    value: stats?.totalTracks ?? "—",
                    sub: `${stats?.freeTracks ?? 0} free · ${stats?.premiumTracks ?? 0} premium`,
                  },
                  {
                    icon: <Award size={18} />,
                    label: "Certificates",
                    value: stats?.totalLicenses ?? "—",
                    sub: `${stats?.activeLicenses ?? 0} active`,
                  },
                  {
                    icon: <Users size={18} />,
                    label: "Subscriptions",
                    value: "—",
                    sub: "Connect Stripe to view",
                  },
                  {
                    icon: <TrendingUp size={18} />,
                    label: "Revenue",
                    value: "—",
                    sub: "Connect Stripe to view",
                  },
                ].map((stat, i) => (
                  <div key={i} className="glass-card p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 flex items-center justify-center border border-gold/20 text-gold">
                        {stat.icon}
                      </div>
                      <p className="text-[10px] uppercase tracking-wider text-gold/40 font-body">{stat.label}</p>
                    </div>
                    <p className="font-display text-3xl text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
                  </div>
                ))}
              </div>

              {/* Quick actions */}
              <div className="glass-card p-6">
                <h3 className="text-xs uppercase tracking-[0.2em] text-gold/70 font-body font-semibold mb-4">
                  Quick Actions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button
                    onClick={seedTracks}
                    disabled={seeding}
                    className="flex items-center gap-3 p-4 border border-gold/10 hover:border-gold/30 hover:bg-gold/5 transition-all text-left"
                  >
                    <Database size={16} className="text-gold shrink-0" />
                    <div>
                      <p className="text-sm text-foreground font-medium">
                        {seeding ? "Seeding..." : "Seed Track Database"}
                      </p>
                      <p className="text-[10px] text-muted-foreground">Load 60 demo tracks</p>
                    </div>
                  </button>
                  <a
                    href="https://dashboard.stripe.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 border border-gold/10 hover:border-gold/30 hover:bg-gold/5 transition-all text-left"
                  >
                    <TrendingUp size={16} className="text-gold shrink-0" />
                    <div>
                      <p className="text-sm text-foreground font-medium">Stripe Dashboard</p>
                      <p className="text-[10px] text-muted-foreground">View revenue & customers</p>
                    </div>
                  </a>
                  <button className="flex items-center gap-3 p-4 border border-gold/10 hover:border-gold/30 hover:bg-gold/5 transition-all text-left">
                    <Shield size={16} className="text-gold shrink-0" />
                    <div>
                      <p className="text-sm text-foreground font-medium">License Reports</p>
                      <p className="text-[10px] text-muted-foreground">Export all certificates</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "tracks" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  {stats?.totalTracks ?? 0} tracks in the library
                </p>
                <button
                  onClick={seedTracks}
                  disabled={seeding}
                  className="flex items-center gap-2 px-4 py-2 bg-gold text-royal-black text-sm font-semibold hover:bg-gold-light transition-colors disabled:opacity-50"
                >
                  <RefreshCw size={14} className={seeding ? "animate-spin" : ""} />
                  {seeding ? "Seeding..." : "Re-seed Tracks"}
                </button>
              </div>

              <div className="glass-card p-6">
                <p className="text-sm text-muted-foreground mb-4">
                  Your audio library is managed via the API. To add real MP3 files:
                </p>
                <ol className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-gold font-mono text-xs mt-0.5">01</span>
                    <span>Upload your MP3 files to the R2 storage bucket</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-gold font-mono text-xs mt-0.5">02</span>
                    <span>Update the track records in the database with the R2 URLs</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-gold font-mono text-xs mt-0.5">03</span>
                    <span>The audio player will automatically load from the URLs</span>
                  </li>
                </ol>
              </div>

              {/* Category breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                  <h4 className="text-xs uppercase tracking-[0.2em] text-gold/70 mb-4">Free Remixes</h4>
                  <p className="font-display text-4xl text-foreground mb-2">{stats?.freeTracks ?? 0}</p>
                  <p className="text-xs text-muted-foreground">Suno AI-generated Canon remixes</p>
                  <div className="mt-4 w-full h-1 bg-white/5">
                    <div className="h-full bg-sapphire" style={{ width: `${((stats?.freeTracks ?? 0) / (stats?.totalTracks ?? 1)) * 100}%` }} />
                  </div>
                </div>
                <div className="glass-card p-6">
                  <h4 className="text-xs uppercase tracking-[0.2em] text-gold/70 mb-4">Premium Masters</h4>
                  <p className="font-display text-4xl text-foreground mb-2">{stats?.premiumTracks ?? 0}</p>
                  <p className="text-xs text-muted-foreground">Cover Persona HD collection</p>
                  <div className="mt-4 w-full h-1 bg-white/5">
                    <div className="h-full bg-gold" style={{ width: `${((stats?.premiumTracks ?? 0) / (stats?.totalTracks ?? 1)) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="space-y-6 max-w-2xl">
              <div className="glass-card p-6">
                <h4 className="text-xs uppercase tracking-[0.2em] text-gold/70 mb-4">Shopify Integration</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Configure your Shopify store URL for the 4K Audio Pack purchase link.
                </p>
                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-gold/40 mb-2">
                    Shopify Product URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://your-shop.myshopify.com/products/4k-audio-pack"
                    className="w-full px-4 py-3 bg-royal-black border border-gold/10 text-foreground text-sm placeholder:text-muted-foreground/30 focus:border-gold/40 focus:outline-none transition-colors"
                  />
                  <p className="text-[10px] text-muted-foreground mt-2">
                    This URL will be used on the Shop page. Update it in <code className="text-gold/60">src/web/pages/shop.tsx</code>
                  </p>
                </div>
              </div>

              <div className="glass-card p-6">
                <h4 className="text-xs uppercase tracking-[0.2em] text-gold/70 mb-4">Stripe Configuration</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Stripe is managed via the Autumn payments platform. Connect your Stripe account
                  in the dashboard for live payments.
                </p>
                <a
                  href="https://dashboard.stripe.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-gold/20 text-sm text-gold hover:bg-gold/5 transition-colors"
                >
                  Open Stripe Dashboard
                </a>
              </div>

              <div className="glass-card p-6">
                <h4 className="text-xs uppercase tracking-[0.2em] text-gold/70 mb-4">Email Configuration</h4>
                <p className="text-sm text-muted-foreground">
                  Transactional emails (license certificates) are sent via the Runable email service
                  from <span className="text-gold/70">novalyxdesigns.com</span>.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
