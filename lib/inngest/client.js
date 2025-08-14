import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "finAI", // Unique app ID
  name: "FinAI",
  retryFunction: async (attempt) => ({
    delay: Math.pow(2, attempt) * 1000, // Exponential backoff
    maxAttempts: 2,
  }),
});
