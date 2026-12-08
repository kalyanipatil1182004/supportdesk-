
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is required.");
  }

  const url = new URL(databaseUrl);
  const databaseName = decodeURIComponent(url.pathname.slice(1));

  if (
    !url.hostname.endsWith(".neon.tech") ||
    databaseName !== "neondb"
  ) {
    throw new Error("Only the confirmed Neon neondb database is allowed.");
  }

  if (process.env.SUPPORTDESK_ALLOW_PRODUCTION_ROLE_SETUP !== "true") {
    throw new Error("Explicit setup confirmation is required.");
  }

  const password = process.env.SUPPORTDESK_AGENT_PASSWORD;

  if (!password || password.length < 12) {
    throw new Error("Agent password must contain at least 12 characters.");
  }

  const currentDatabase = await prisma.$queryRaw<
    { database_name: string }[]
  >`SELECT current_database() AS database_name`;

  if (currentDatabase[0]?.database_name !== "neondb") {
    throw new Error("Connected database verification failed.");
  }

  const email = "supportdesk.dev.agent.test2026@example.com";

  const existing = await prisma.user.findUnique({
    where: { email },
    select: { role: true },
  });

  if (existing) {
    if (existing.role !== "agent") {
      throw new Error("This email already exists with a different role.");
    }

    console.log("Agent account already exists.");
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.create({
    data: {
      name: "SupportDesk Agent",
      email,
      passwordHash,
      role: "agent",
    },
  });

  console.log("Agent account created successfully.");
}

main()
  .catch((error) => {
    console.error("Agent setup failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
