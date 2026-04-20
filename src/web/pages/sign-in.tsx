import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Logo } from "@/components/logo";
import { authClient } from "@/lib/auth";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

export default function SignIn() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await authClient.signIn.email({
        email,
        password,
      });
      if (result.error) {
        setError(result.error.message || "Invalid credentials");
      } else {
        setLocation("/dashboard");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-royal-black flex items-center justify-center relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold/[0.02] rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-sapphire/[0.02] rounded-full blur-[100px]" />

      <div className="relative z-10 w-full max-w-md mx-6">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link href="/">
            <div className="inline-block">
              <Logo size="lg" />
            </div>
          </Link>
          <h1 className="font-display text-3xl text-foreground mt-6">Welcome Back</h1>
          <p className="text-sm text-muted-foreground mt-2">
            Sign in to access the Licensing Vault
          </p>
        </div>

        {/* Form */}
        <div className="glass-card p-8 gold-border-gradient">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-[0.15em] text-gold/60 mb-2 font-body">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-royal-black border border-gold/10 text-foreground text-sm placeholder:text-muted-foreground/40 focus:border-gold/40 focus:outline-none transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.15em] text-gold/60 mb-2 font-body">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 pr-12 bg-royal-black border border-gold/10 text-foreground text-sm placeholder:text-muted-foreground/40 focus:border-gold/40 focus:outline-none transition-colors"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="px-4 py-3 border border-destructive/30 bg-destructive/5 text-destructive text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gold text-royal-black font-body font-semibold text-sm tracking-wide hover:bg-gold-light transition-all duration-300 disabled:opacity-50"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-royal-black/30 border-t-royal-black rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight size={14} />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don't have an account?{" "}
          <Link href="/sign-up">
            <span className="text-gold hover:text-gold-light transition-colors cursor-pointer">
              Create one
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
}
