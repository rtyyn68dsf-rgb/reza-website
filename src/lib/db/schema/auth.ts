/**
 * Identity/RBAC-schema — architectuurbesluit 15-08-2026 (individuele
 * accounts, geen gedeelde rol-accounts; centraal identity-systeem).
 *
 * `user`/`account`/`session`/`verificationToken` volgen bewust exact de
 * tabel-/kolomnamen die de officiële Auth.js Drizzle-Postgres-adapter
 * (`@auth/drizzle-adapter`) verwacht (zie Auth.js-integratieplan in
 * ACTUALITY-INFRASTRUCTUUR-ARCHITECTUUR.md §10a) — zodat het aansluiten
 * van een echte identity provider later een kwestie is van de adapter
 * importeren, niet van dit schema herontwerpen.
 *
 * `role`/`user_role` zijn REZA-eigen (geen Auth.js-standaard): een
 * losstaande many-to-many-koppeling i.p.v. één `role`-kolom op `user`,
 * juist om multi-role (bv. tegelijk reviewer én publisher, besluit
 * 15-08-2026 punt 2) en toekomstige rollen (Legal Reviewer, Content
 * Manager, …) zonder migratie-van-een-kolom-naar-een-tabel te
 * ondersteunen — die stap is nu al gezet.
 */
import { pgEnum, pgTable, primaryKey, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Bewust een Postgres-enum: rollen zijn een architectuurbeslissing (zie
 * src/lib/auth/roles.ts, `Role`), geen door eindgebruikers vrij in te
 * voeren waarde. Een nieuwe rol toevoegen is een expliciete, bewuste
 * migratie — precies zoals RBAC-uitbreiding hoort te gaan, nooit
 * per ongeluk via een typo in een tekstveld.
 */
export const roleEnum = pgEnum("role", ["admin", "reviewer", "publisher"]);

export const users = pgTable("user", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name"),
  email: text("email").notNull().unique(),
  emailVerified: timestamp("emailVerified", { mode: "date" }),
  image: text("image"),
  createdAt: timestamp("createdAt", { mode: "date" }).notNull().defaultNow(),
});

/** Many-to-many user <-> role — zie module-comment hierboven voor de motivatie t.o.v. één `role`-kolom. */
export const userRoles = pgTable(
  "user_role",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: roleEnum("role").notNull(),
    grantedAt: timestamp("grantedAt", { mode: "date" }).notNull().defaultNow(),
    /** Wie deze rol heeft toegekend — zelf ook auditbaar (RBAC-beheer is admin:manage-roles, zie src/lib/auth/roles.ts). */
    grantedByUserId: text("grantedByUserId").references(() => users.id),
  },
  (table) => [primaryKey({ columns: [table.userId, table.role] })],
);

/** Auth.js-adapter-standaardtabel — OAuth-accountkoppelingen (bv. Google/Microsoft-login). */
export const accounts = pgTable(
  "account",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("providerAccountId").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: text("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (table) => [primaryKey({ columns: [table.provider, table.providerAccountId] })],
);

/** Auth.js-adapter-standaardtabel — actieve sessies (database session strategy). */
export const sessions = pgTable("session", {
  sessionToken: text("sessionToken").primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

/** Auth.js-adapter-standaardtabel — magic-link/e-mailverificatietokens. */
export const verificationTokens = pgTable(
  "verificationToken",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (table) => [primaryKey({ columns: [table.identifier, table.token] })],
);
