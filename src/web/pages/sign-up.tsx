import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Logo } from "@/components/logo";
import { authClient } from "@/lib/auth";
import { Eye, EyeOff, ArrowRight, Music } from "lucide-react";

export default function SignUp() {
  const [, setLocation] = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      setLoading(false);
      return;
    }

    try {
      const result = await authClient.signUp.email({
        name,
        email,
        password,
      });
      if (result.error) {
        setError(result.error.message || "Sign up failed");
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
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-gold/[0.02] rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 left-1/4 w-[300px] h-[300px] bg-sapphire/[0.02] rounded-full blur-[100px]" />

      <div className="relative z-10 w-full max-w-md mx-6">
        <div className="text-center mb-10">
          <Link href="/">
            <div className="inline-block">
              <Logo size="lg" />
            </div>
          </Link>
          <h1 className="font-display text-3xl text-foreground mt-6">Join the Label</h1>
          <p className="text-sm text-muted-foreground mt-2">
            Create your account to access premium audio
          </p>
        </div>

        <div className="glass-card p-8 gold-border-gradient">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-[0.15em] text-gold/60 mb-2 font-body">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 bg-royal-black border border-gold/10 text-foreground text-sm placeholder:text-muted-foreground/40 focus:border-gold/40 focus:outline-none transition-colors"
                placeholder="Your full name"
              />
            </div>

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
                  placeholder="Min. 8 characters"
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
                  Create Account
                  <ArrowRight size={14} />
                </>
              )}
            </button>
          </form>

          {/* Trust badges */}
          <div className="mt-6 pt-6 border-t border-gold/10 flex items-center justify-center gap-6 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1">
              <Music size={10} className="text-gold/40" />
              10 Free Remixes
            </span>
            <span className="flex items-center gap-1">
              <Music size={10} className="text-gold/40" />
              No credit card
            </span>
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link href="/sign-in">
            <span className="text-gold hover:text-gold-light transition-colors cursor-pointer">
              Sign in
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
}
