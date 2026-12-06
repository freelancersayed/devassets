import client from "./mongodb";
import { Db, ObjectId } from "mongodb";

export interface UserDoc {
  _id?: ObjectId | string;
  id?: string;
  email: string;
  name?: string;
  createdAt: Date;
  updatedAt?: Date;
}

export interface UserPurchaseDoc {
  _id?: ObjectId | string;
  userId: string;
  productId: string;
  purchasedAt: Date;
  status: "ACTIVE" | "EXPIRED";
  licenseKey?: string;
  productSlug?: string;
  productTitle?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UserCreditDoc {
  _id?: ObjectId | string;
  userId: string;
  remainingDownloads: number;
  expiresAt: Date;
  updatedAt?: Date;
}

export interface CatalogItemDoc {
  _id?: ObjectId | string;
  id?: string;
  type: "prompt" | "guide";
  title: string;
  slug: string;
  description: string;
  price: number;
  regularPrice?: number;
  badge: string;
  deliverables: string[];
  samplePreview?: string;
  chapters?: string[];
  assetUrl?: string;
  status: "published" | "draft";
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Returns connected MongoDB database instance
 */
export async function getDb(): Promise<Db> {
  const dbName = process.env.DB_NAME || "DevAssets";
  return client.db(dbName);
}

/**
 * Direct typed access to native MongoDB Collections
 */
export async function getCollections() {
  const database = await getDb();
  return {
    db: database,
    users: database.collection<UserDoc>("users"),
    userPurchases: database.collection<UserPurchaseDoc>("user_purchases"),
    userCredits: database.collection<UserCreditDoc>("user_credits"),
    catalogItems: database.collection<CatalogItemDoc>("catalog_items"),
  };
}

/**
 * Automatically creates unique compound indexes for MongoDB
 */
export async function ensureMongoIndexes() {
  try {
    const { users, userPurchases, userCredits, catalogItems } = await getCollections();
    await users.createIndex({ email: 1 }, { unique: true, sparse: true });
    await userPurchases.createIndex(
      { userId: 1, productId: 1 },
      { unique: true }
    );
    await userCredits.createIndex({ userId: 1 }, { unique: true });
    await catalogItems.createIndex({ slug: 1 }, { unique: true });
  } catch (err) {
    console.warn("[MongoDB] Index initialization notice:", err);
  }
}
