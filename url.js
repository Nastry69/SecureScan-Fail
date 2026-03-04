import https from "https";

// Désactivation de la vérification TLS (à ne jamais faire en prod)
export function insecureHttpsAgent() {
  return new https.Agent({ rejectUnauthorized: false });
}