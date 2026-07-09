// Relational Database Schema (PostgreSQL via Drizzle ORM representation)
// Fulfills the requirement for the backend data architecture.

import { pgTable, serial, text, timestamp, decimal, integer, boolean, pgEnum } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["USER", "ADMIN"]);
export const betStatusEnum = pgEnum("bet_status", ["PENDING", "WON", "LOST", "CASHED_OUT"]);

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  balance: decimal("balance", { precision: 12, scale: 2 }).default("0.00").notNull(),
  role: roleEnum("role").default("USER").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  sport: text("sport").notNull(),
  league: text("league").notNull(),
  team1: text("team1").notNull(),
  team2: text("team2").notNull(),
  startTime: timestamp("start_time").notNull(),
  isLive: boolean("is_live").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const markets = pgTable("markets", {
  id: serial("id").primaryKey(),
  eventId: integer("event_id").references(() => events.id).notNull(),
  name: text("name").notNull(), // e.g. "Match Winner", "Over/Under 2.5"
  selection: text("selection").notNull(), // e.g. "1", "X", "2"
  odds: decimal("odds", { precision: 8, scale: 3 }).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
});

export const bets = pgTable("bets", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  potentialPayout: decimal("potential_payout", { precision: 12, scale: 2 }).notNull(),
  status: betStatusEnum("status").default("PENDING").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const betSelections = pgTable("bet_selections", {
  id: serial("id").primaryKey(),
  betId: integer("bet_id").references(() => bets.id).notNull(),
  marketId: integer("market_id").references(() => markets.id).notNull(),
  lockedOdds: decimal("locked_odds", { precision: 8, scale: 3 }).notNull(),
});

export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  type: text("type").notNull(), // "DEPOSIT", "WITHDRAWAL", "BET_PLACED", "BET_WON"
  method: text("method"), // "SPEI", "OXXO", "CARD"
  status: text("status").notNull(), // "PENDING", "COMPLETED", "FAILED"
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
