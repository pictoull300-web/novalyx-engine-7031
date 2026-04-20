import { Hono } from "hono";
import { cors } from "hono/cors";
import { createAuth } from "./auth";
import { authMiddleware, authenticatedOnly } from "./middleware/authentication";
import { database } from "./database";
import { tracks, licenses, emailLeads } from "./database/schema";
import { eq, desc } from "drizzle-orm";
import { sendEmail } from "@runablehq/website-runtime/server";
import { env } from "cloudflare:workers";

const app = new Hono().basePath("api");

app.use(cors({ origin: "*" }));

// ─── Auth Routes ──────────────────────────────────────
app.all("/auth/**", (c) => {
  const url = new URL(c.req.url);
  const auth = createAuth(`${url.protocol}//${url.host}`);
  return auth.handler(c.req.raw);
});

// ─── Auth Middleware (all subsequent routes) ──────────
app.use("/*", authMiddleware);

// ─── Ping ─────────────────────────────────────────────
app.get("/ping", (c) => c.json({ message: `Pong! ${Date.now()}` }));

// ─── Public: Free Tracks ──────────────────────────────
app.get("/tracks/free", async (c) => {
  const results = await database
    .select()
    .from(tracks)
    .where(eq(tracks.category, "free"))
    .orderBy(tracks.order);
  return c.json(results);
});

// ─── Public: All tracks (limited info for non-subscribers)
app.get("/tracks", async (c) => {
  const results = await database
    .select()
    .from(tracks)
    .orderBy(tracks.order);
  return c.json(results);
});

// ─── Protected: Premium Tracks ────────────────────────
app.get("/tracks/premium", authenticatedOnly, async (c) => {
  const results = await database
    .select()
    .from(tracks)
    .where(eq(tracks.category, "premium"))
    .orderBy(tracks.order);
  return c.json(results);
});

// ─── Protected: Generate License Certificate ──────────
app.post("/licenses/generate", authenticatedOnly, async (c) => {
  const user = c.get("user") as any;
  const { planId } = await c.req.json();

  const certNumber = `NVX-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

  const now = new Date();
  const licenseData = {
    id: crypto.randomUUID(),
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    planId: planId || "basic",
    licenseType: "subscription" as const,
    certificateNumber: certNumber,
    validFrom: now,
    validUntil: new Date(now.getFullYear() + 1, now.getMonth(), now.getDate()),
    isActive: true,
    generatedAt: now,
  };

  await database.insert(licenses).values(licenseData);

  // Send email notification
  try {
    await sendEmail({
      url: env.RUNABLE_URL,
      to: user.email,
      subject: `Your NOVALYX RENAISSANCE License — ${certNumber}`,
      html: `
        <div style="background:#07050A;color:#FAFAF9;padding:40px;font-family:Georgia,serif;">
          <h1 style="color:#D4AF37;font-size:28px;margin-bottom:20px;">NOVALYX RENAISSANCE</h1>
          <p style="color:#A09B8C;font-size:14px;text-transform:uppercase;letter-spacing:2px;">Commercial Usage Certificate</p>
          <hr style="border:1px solid rgba(212,175,55,0.2);margin:20px 0;">
          <p><strong style="color:#D4AF37;">Certificate #:</strong> ${certNumber}</p>
          <p><strong style="color:#D4AF37;">Licensee:</strong> ${user.name}</p>
          <p><strong style="color:#D4AF37;">Plan:</strong> ${planId?.toUpperCase() || 'BASIC'}</p>
          <p><strong style="color:#D4AF37;">Valid From:</strong> ${now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <p style="margin-top:30px;color:#A09B8C;font-size:12px;">This certificate grants commercial usage rights under the terms of your active subscription. © NOVALYX RENAISSANCE</p>
        </div>
      `,
    });
  } catch (e) {
    // Email is non-blocking
  }

  return c.json(licenseData);
});

// ─── Protected: My Licenses ───────────────────────────
app.get("/licenses/mine", authenticatedOnly, async (c) => {
  const user = c.get("user") as any;
  const results = await database
    .select()
    .from(licenses)
    .where(eq(licenses.userId, user.id))
    .orderBy(desc(licenses.generatedAt));
  return c.json(results);
});

// ─── Public: Email Capture (Discovery downloads) ──────
app.post("/email-capture", async (c) => {
  try {
    const { email, source, trackTitle } = await c.req.json();
    if (!email) return c.json({ error: "Email required" }, 400);

    await database.insert(emailLeads).values({
      id: crypto.randomUUID(),
      email,
      source: source || "discovery_download",
      trackTitle: trackTitle || null,
      createdAt: new Date(),
    });

    // Send the 5 bonus tracks email
    try {
      await sendEmail({
        url: env.RUNABLE_URL,
        to: email,
        subject: "Vos 5 versions exclusives NOVALYX — Cadeau !",
        html: `
          <div style="background:#07050A;color:#FAFAF9;padding:40px;font-family:Georgia,serif;max-width:600px;margin:0 auto;">
            <h1 style="color:#D4AF37;font-size:28px;margin-bottom:8px;">NOVALYX RENAISSANCE</h1>
            <p style="color:#A09B8C;font-size:12px;text-transform:uppercase;letter-spacing:3px;margin-bottom:30px;">Canon Master Series</p>
            <hr style="border:1px solid rgba(212,175,55,0.2);margin:20px 0;">
            <h2 style="color:#FAFAF9;font-size:20px;">Merci pour votre téléchargement !</h2>
            <p style="color:#A09B8C;line-height:1.7;">Vous avez téléchargé <strong style="color:#D4AF37;">${trackTitle || "un sample"}</strong>. Comme promis, voici vos 5 versions exclusives bonus.</p>
            <p style="color:#A09B8C;line-height:1.7;margin-top:20px;">Vos bonus seront envoyés dans un email séparé sous 24h. En attendant, découvrez notre collection complète :</p>
            <div style="text-align:center;margin:30px 0;">
              <a href="https://k68vbplnh98qalyci6oi1ato19ym7kpa.runable.site/pricing" style="display:inline-block;padding:14px 28px;background:#D4AF37;color:#07050A;text-decoration:none;font-weight:bold;font-size:14px;letter-spacing:1px;">VOIR LES PLANS PREMIUM</a>
            </div>
            <hr style="border:1px solid rgba(212,175,55,0.1);margin:30px 0;">
            <p style="color:#A09B8C;font-size:11px;">© NOVALYX RENAISSANCE — novalyxdesigns.com</p>
          </div>
        `,
      });
    } catch {}

    return c.json({ success: true });
  } catch {
    return c.json({ error: "Failed" }, 500);
  }
});

// ─── Admin: Seed Tracks (ELITE NOMENCLATURE) ──────────
app.post("/admin/seed", async (c) => {
  // Elite tag system
  const tagMap = (i: number) => {
    const idx = i % 4;
    if (idx === 0) return "[RENAISSANCE]";
    if (idx === 1) return "[EPIC ORCHESTRA]";
    if (idx === 2) return "[MODERN PULSE]";
    return "[ZEN CRYSTAL]";
  };

  // Free tracks (10 elite versions) - always visible
  const freeTracks = Array.from({ length: 10 }, (_, i) => {
    const tag = tagMap(i);
    return {
      id: `free-${i + 1}`,
      title: `NOVALYX_PACHELBEL_ENGINE_v${String(i + 1).padStart(2, "0")}`,
      artist: "NOVALYX RENAISSANCE",
      category: "free" as const,
      genre: tag,
      duration: 165 + Math.floor(Math.random() * 60),
      bpm: [72, 128, 120, 60][i % 4],
      key: "D Major",
      description: `NOVALYX Pachelbel Engine v${String(i + 1).padStart(2, "0")} — ${tag} Master Edition. Surgical mastérisation. Commercial license included.`,
      mp3Url: [
        "https://cdn1.suno.ai/8960fa78-a7de-4f5f-9c1c-013f8b91a4ae.mp3",
        "https://cdn1.suno.ai/cafab41b-0e02-4c3e-9e2e-11949a0c51d1.mp3",
        "https://cdn1.suno.ai/b0400196-01ca-4c86-91c5-450b87474023.mp3",
        "https://cdn1.suno.ai/00d83bc3-8341-45be-b68f-764ce26f6151.mp3",
        "https://cdn1.suno.ai/18ecab7c-45a2-42f1-bffd-d9875e8d14fb.mp3",
        "https://cdn1.suno.ai/b80327ac-746f-4ee3-99c0-c30f4d01159f.mp3",
        "https://cdn1.suno.ai/6aa4dfd6-5587-4867-8a93-6c1cfeba5a1a.mp3",
        "https://cdn1.suno.ai/bc4b92ae-77d7-42d4-938e-77b50742e364.mp3",
        "https://cdn1.suno.ai/b9898346-4eb5-44cb-bcba-b9baf2f133de.mp3",
        "https://cdn1.suno.ai/e40bbb44-554a-4867-9525-b46544522451.mp3",
      ][i],
      order: i + 1,
    };
  });

  // Premium tracks (50 elite versions) - vault exclusive
  const premiumTracks = Array.from({ length: 50 }, (_, i) => {
    const tag = tagMap(i);
    const vNum = String(i + 11).padStart(2, "0");
    return {
      id: `premium-${i + 1}`,
      title: `NOVALYX_PACHELBEL_ENGINE_v${vNum}`,
      artist: "NOVALYX RENAISSANCE",
      category: "premium" as const,
      genre: tag,
      duration: 180 + Math.floor(Math.random() * 120),
      bpm: [72, 128, 120, 60][(i + 1) % 4],
      key: "D Major",
      description: `NOVALYX Pachelbel Engine v${vNum} — ${tag} Master Edition. 32-bit/192kHz. Commercial license included.`,
      wavUrl: `https://your-server.com/audio/NOVALYX_PACHELBEL_ENGINE_v${vNum}.wav`,
      order: i + 11,
    };
  });

  // Clear existing and re-seed
  await database.delete(tracks);
  for (const track of [...freeTracks, ...premiumTracks]) {
    await database.insert(tracks).values(track);
  }

  return c.json({ message: "Seeded successfully (Elite Nomenclature)", count: freeTracks.length + premiumTracks.length });
});

// ─── Admin: Get All Users (simplified) ────────────────
app.get("/admin/stats", authenticatedOnly, async (c) => {
  const allTracks = await database.select().from(tracks);
  const allLicenses = await database.select().from(licenses);
  const allLeads = await database.select().from(emailLeads);
  return c.json({
    totalTracks: allTracks.length,
    freeTracks: allTracks.filter((t) => t.category === "free").length,
    premiumTracks: allTracks.filter((t) => t.category === "premium").length,
    totalLicenses: allLicenses.length,
    activeLicenses: allLicenses.filter((l) => l.isActive).length,
    emailLeads: allLeads.length,
  });
});

// ─── MONDE INFINI: Create Payment Intent ──────────────
app.post("/create-payment-intent", async (c) => {
  const { amount, currency, product, description } = await c.req.json();

  // Validation
  if (!amount || !currency) {
    return c.json({ error: "Missing amount or currency" }, 400);
  }

  // Mock Stripe test mode response
  // In production, call actual Stripe API via fetch to your backend
  const mockClientSecret = `pi_test_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

  return c.json({
    clientSecret: mockClientSecret,
    amount,
    currency,
    product,
    description,
    checkoutUrl: `/checkout?amount=${amount}&currency=${currency}&product=${product}&secret=${mockClientSecret}`,
  });
});

// ─── MONDE INFINI: Checkout Page ──────────────────────
app.get("/checkout", async (c) => {
  const amount = c.req.query("amount");
  const currency = c.req.query("currency");
  const product = c.req.query("product");

  return c.json({
    message: "Checkout initiated",
    amount,
    currency,
    product,
    testMode: true,
    nextStep: "Redirect to Stripe hosted checkout or confirm payment locally",
  });
});

export default app;
