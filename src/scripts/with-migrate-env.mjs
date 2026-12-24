// Runs a command with DATABASE_URL overridden to DATABASE_MIGRATE_URL, so
// migrations and the seed script go through the session pooler instead of
// the transaction pooler the running app uses. Portable across shells
// (avoids `$VAR` substitution, which cmd.exe doesn't support).
import { spawnSync } from "node:child_process";
import { config } from "dotenv";

config({ path: [".env.local", ".env"], quiet: true });

if (!process.env.DATABASE_MIGRATE_URL) {
  console.error("DATABASE_MIGRATE_URL is not set. Check .env.example for the full list.");
  process.exit(1);
}

const [command, ...args] = process.argv.slice(2);
const result = spawnSync(command, args, {
  stdio: "inherit",
  shell: true,
  env: { ...process.env, DATABASE_URL: process.env.DATABASE_MIGRATE_URL },
});

process.exit(result.status ?? 1);
