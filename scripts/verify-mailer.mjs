#!/usr/bin/env node
/**
 * REZA Health & Performance — Veilige SMTP Verificatie Script
 *
 * Dit script controleert de mailerconfiguratie en verifieert de verbinding
 * met de geautoriseerde Zoho SMTP provider zonder geheimen te loggen.
 *
 * Gebruik:
 *   node scripts/verify-mailer.mjs [--send]
 *
 * Zonder `--send`: test alleen de SMTP handshake / authenticatie (transporter.verify()).
 * Met `--send`: stuurt één verificatiemail uitsluitend naar CONTACT_TO_EMAIL.
 */
import nodemailer from "nodemailer";

const host = process.env.ZOHO_SMTP_HOST || "smtp.zoho.eu";
const port = Number(process.env.ZOHO_SMTP_PORT || "465");
const user = process.env.ZOHO_SMTP_USER;
const pass = process.env.ZOHO_SMTP_PASS;
const to = process.env.CONTACT_TO_EMAIL;
const from = process.env.CONTACT_FROM_EMAIL || user;

console.log("==================================================");
console.log("  REZA Health & Performance — Mailer Verificatie");
console.log("==================================================");

const missing = [];
if (!user) missing.push("ZOHO_SMTP_USER");
if (!pass) missing.push("ZOHO_SMTP_PASS");
if (!to) missing.push("CONTACT_TO_EMAIL");

if (missing.length > 0) {
  console.log("\n⚠️  Status: NIET GECONFIGUREERD (Fail-Closed)");
  console.log(`Ontbrekende variabelen: ${missing.join(", ")}`);
  console.log("\nInstructie voor Roberto:");
  console.log("Voer de variabelen veilig in via Vercel Dashboard of Vercel CLI:");
  console.log("  vercel env add ZOHO_SMTP_USER production");
  console.log("  vercel env add ZOHO_SMTP_PASS production");
  console.log("  vercel env add CONTACT_TO_EMAIL production");
  console.log("\nGeen secrets in git, chat of publieke logs plaatsen.");
  process.exit(0);
}

// Masked summary for logging (no secrets leaked)
const maskEmail = (em) => {
  if (!em) return "onbekend";
  const [local, domain] = em.split("@");
  return `${local.slice(0, 2)}***@${domain || ""}`;
};

console.log(`\nHost: ${host}:${port} (${port === 465 ? "SSL" : "TLS"})`);
console.log(`Afzender: ${maskEmail(from)}`);
console.log(`Ontvanger: ${maskEmail(to)}`);

const transporter = nodemailer.createTransport({
  host,
  port,
  secure: port === 465,
  auth: { user, pass },
  connectionTimeout: 8_000,
  greetingTimeout: 8_000,
  socketTimeout: 12_000,
});

async function run() {
  try {
    console.log("\n1. Verifiëren van SMTP verbinding en authenticatie...");
    await transporter.verify();
    console.log("✅ SMTP Handshake & Authenticatie: GESLAAGD (Provider verbonden)");

    const shouldSend = process.argv.includes("--send");
    if (shouldSend) {
      console.log(`\n2. Versturen van verificatiemail naar ${maskEmail(to)}...`);
      const info = await transporter.sendMail({
        from: `"REZA Verificatie" <${from}>`,
        to,
        subject: "REZA Health & Performance — Verificatie Contactmail",
        text: `Dit is een geautomatiseerde verificatietest voor het REZA contactformulier.\n\nTijdstip: ${new Date().toISOString()}\nHost: ${host}\nStatus: Provider bezorging geaccepteerd.`,
      });

      console.log("✅ Testmail verzonden!");
      console.log(`Message-ID: ${info.messageId}`);
      console.log(`Geaccepteerd door provider: ${info.accepted?.join(", ")}`);
    } else {
      console.log("\nTip: Voer uit met `--send` om daadwerkelijk een testmail naar Roberto's inbox te sturen.");
    }
  } catch (error) {
    console.error("\n❌ Fout bij SMTP verbinding:", error.message || error);
    process.exit(1);
  }
}

run();
