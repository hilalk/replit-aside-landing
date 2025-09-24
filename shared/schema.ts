import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Consent records for terms agreement tracking
export const consentRecords = pgTable("consent_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  requestId: varchar("request_id").notNull().unique(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  agreeToTerms: boolean("agree_to_terms").notNull(),
  clientConsentAt: text("client_consent_at").notNull(), // ISO string from client
  serverConsentAt: timestamp("server_consent_at").notNull().default(sql`now()`),
  termsUrl: text("terms_url").notNull(),
  termsVersion: text("terms_version").notNull(),
  userIp: text("user_ip").notNull(),
  userAgent: text("user_agent").notNull(),
  referrer: text("referrer")
});

export const insertConsentRecordSchema = createInsertSchema(consentRecords).omit({
  id: true,
  serverConsentAt: true
});

export type InsertConsentRecord = z.infer<typeof insertConsentRecordSchema>;
export type ConsentRecord = typeof consentRecords.$inferSelect;
