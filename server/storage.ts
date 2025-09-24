import { type User, type InsertUser, type ConsentRecord, type InsertConsentRecord } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createConsentRecord(record: InsertConsentRecord): Promise<ConsentRecord>;
  getConsentRecord(requestId: string): Promise<ConsentRecord | undefined>;
  getAllConsentRecords(): Promise<ConsentRecord[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private consentRecords: Map<string, ConsentRecord>;

  constructor() {
    this.users = new Map();
    this.consentRecords = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createConsentRecord(insertRecord: InsertConsentRecord): Promise<ConsentRecord> {
    const id = randomUUID();
    const record: ConsentRecord = {
      ...insertRecord,
      id,
      serverConsentAt: new Date(),
      referrer: insertRecord.referrer || null
    };
    this.consentRecords.set(record.requestId, record);
    return record;
  }

  async getConsentRecord(requestId: string): Promise<ConsentRecord | undefined> {
    return this.consentRecords.get(requestId);
  }

  async getAllConsentRecords(): Promise<ConsentRecord[]> {
    return Array.from(this.consentRecords.values());
  }
}

export const storage = new MemStorage();
