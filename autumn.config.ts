import { feature, plan, item } from "atmn";

// Feature: Access to the premium licensing vault
export const vaultAccess = feature({
  id: "vault_access",
  name: "Licensing Vault Access",
  type: "boolean",
});

// Feature: License certificate generation
export const licenseGeneration = feature({
  id: "license_generation",
  name: "License Certificate Generation",
  type: "metered",
  consumable: true,
});

// Feature: Track downloads (premium tracks)
export const trackDownloads = feature({
  id: "track_downloads",
  name: "Track Downloads",
  type: "metered",
  consumable: true,
});

// ─── Plans ────────────────────────────────────────────

export const free = plan({
  id: "free",
  name: "Free",
  autoEnable: true,
  items: [
    item({ featureId: licenseGeneration.id, included: 0, reset: { interval: "month" } }),
    item({ featureId: trackDownloads.id, included: 0, reset: { interval: "month" } }),
  ],
});

export const basic = plan({
  id: "basic",
  name: "Basic — Personal Use",
  price: { amount: 1500, interval: "month" }, // $15/month
  items: [
    item({ featureId: vaultAccess.id }),
    item({ featureId: licenseGeneration.id, included: 5, reset: { interval: "month" } }),
    item({ featureId: trackDownloads.id, included: 10, reset: { interval: "month" } }),
  ],
});

export const pro = plan({
  id: "pro",
  name: "Pro — Clinical & Commercial",
  price: { amount: 3900, interval: "month" }, // $39/month
  items: [
    item({ featureId: vaultAccess.id }),
    item({ featureId: licenseGeneration.id, included: 25, reset: { interval: "month" } }),
    item({ featureId: trackDownloads.id, included: 50, reset: { interval: "month" } }),
  ],
});

export const elite = plan({
  id: "elite",
  name: "Elite — Agencies & Multi-Sites",
  price: { amount: 9900, interval: "month" }, // $99/month
  items: [
    item({ featureId: vaultAccess.id }),
    item({ featureId: licenseGeneration.id, unlimited: true }),
    item({ featureId: trackDownloads.id, unlimited: true }),
  ],
});

export default {
  features: [vaultAccess, licenseGeneration, trackDownloads],
  plans: [free, basic, pro, elite],
};
