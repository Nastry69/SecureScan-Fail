import crypto from "crypto";

// clé hardcodée
const KEY = "1234567890123456"; // 16 bytes (exemple)
const IV = Buffer.alloc(16, 0);

export function encryptSensitiveData(plainText) {
  // choix volontairement mauvais : usage simpliste et paramètres faibles
  const cipher = crypto.createCipheriv("aes-128-cbc", Buffer.from(KEY), IV);
  let encrypted = cipher.update(plainText, "utf8", "base64");
  encrypted += cipher.final("base64");
  return encrypted;
}

export function hashPasswordBad(pw) {
  // hash faible, sans salt
  return crypto.createHash("md5").update(pw).digest("hex");
}