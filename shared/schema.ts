import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const submissions = pgTable("submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  studentClass: text("student_class").notNull(),
  section: text("section").notNull(),
  roll: integer("roll").notNull(),
  email: text("email").notNull(),
  description: text("description").notNull(),
  audioData: text("audio_data").notNull(), // Base64 encoded audio
});

export const insertSubmissionSchema = createInsertSchema(submissions).omit({ id: true });

export const submitFormSchema = insertSubmissionSchema.extend({
  description: z.string().refine((val) => {
    return val.split(/\s+/).filter(word => word.length > 0).length <= 200;
  }, { message: "Description must be 200 words maximum." }),
  studentClass: z.enum(["5", "6", "7", "8", "9", "10"]),
  section: z.enum(["Palash", "Shapla", "Shayma", "Doel", "Jamuna", "Bongshi"])
});

export type Submission = typeof submissions.$inferSelect;
export type InsertSubmission = z.infer<typeof submitFormSchema>;
