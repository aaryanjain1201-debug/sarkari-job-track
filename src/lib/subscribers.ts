/**
 * Subscriber Management - Premium Users (₹99/year)
 * In-memory storage (will reset on server restart during MVP)
 * Admin can add subscribers, and they'll be messaged on new jobs
 */

export interface Subscriber {
  chatId: string;
  username?: string;
  name?: string;
  plan: "free" | "premium";
  status: "active" | "pending" | "expired";
  joinedAt: string;
  expiresAt?: string;
  paymentId?: string;
}

// In-memory store (will reset on serverless cold start)
const subscribers: Map<string, Subscriber> = new Map();

// Initialize with some demo entries if needed
export function addSubscriber(subscriber: Subscriber): boolean {
  if (subscribers.has(subscriber.chatId)) {
    return false; // Already exists
  }
  subscribers.set(subscriber.chatId, subscriber);
  return true;
}

export function removeSubscriber(chatId: string): boolean {
  return subscribers.delete(chatId);
}

export function getSubscriber(chatId: string): Subscriber | undefined {
  return subscribers.get(chatId);
}

export function getAllSubscribers(): Subscriber[] {
  return Array.from(subscribers.values());
}

export function getActiveSubscribers(): Subscriber[] {
  const now = new Date().toISOString();
  return Array.from(subscribers.values()).filter(
    (s) => s.status === "active" && (!s.expiresAt || s.expiresAt > now)
  );
}

export function updateSubscriber(chatId: string, updates: Partial<Subscriber>): boolean {
  const sub = subscribers.get(chatId);
  if (!sub) return false;
  subscribers.set(chatId, { ...sub, ...updates });
  return true;
}

export function isSubscriberActive(chatId: string): boolean {
  const sub = subscribers.get(chatId);
  if (!sub) return false;
  const now = new Date().toISOString();
  return sub.status === "active" && (!sub.expiresAt || sub.expiresAt > now);
}

// Admin function: list all
export function getSubscriberCount(): { total: number; active: number; pending: number } {
  const all = getAllSubscribers();
  return {
    total: all.length,
    active: all.filter((s) => s.status === "active").length,
    pending: all.filter((s) => s.status === "pending").length,
  };
}
