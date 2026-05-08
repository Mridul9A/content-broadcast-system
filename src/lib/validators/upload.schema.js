import { z } from "zod";

export const uploadSchema = z
  .object({
    title: z
      .string()
      .min(1, "Title is required"),

    subject: z
      .string()
      .min(1, "Subject is required"),

    description: z.string().optional(),

    startTime: z
      .string()
      .min(1, "Start time is required"),

    endTime: z
      .string()
      .min(1, "End time is required"),

    rotationDuration: z
      .string()
      .optional(),
  })

  .refine(
    (data) =>
      new Date(data.endTime) >
      new Date(data.startTime),

    {
      message:
        "End time must be after start time",

      path: ["endTime"],
    }
  );