import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "../lib/prisma";

async function main() {
  const email = process.env.DEFAULT_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.DEFAULT_ADMIN_PASSWORD;
  if (!email || !password || password.length < 6) {
    throw new Error("Set DEFAULT_ADMIN_EMAIL and a DEFAULT_ADMIN_PASSWORD of at least six characters.");
  }
  const hash = await bcrypt.hash(password, 12);
  await prisma.user.upsert({
    where: { email },
    create: { name: "Jigme Bhutan Admin", email, password: hash, role: "ADMIN" },
    update: { password: hash, role: "ADMIN" },
  });
  console.log(`Admin account is ready for ${email}.`);
}
main().catch(error => { console.error("Could not create admin account:", error instanceof Error ? error.message : "database error"); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
