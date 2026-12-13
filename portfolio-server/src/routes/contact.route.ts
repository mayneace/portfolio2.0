import { Router } from "express";
import { z } from "zod";
import { logError } from "../config/logger.js";
import { sendContactEmail } from "../libs/email.js";
import {
  sendErrorResponse,
  sendSuccessResponse,
} from "../libs/response-handler.js";
import { contactRateLimiter } from "../middleware/rateLimiter.js";
import { Contact } from "../models/contact.model.js";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(254),
  message: z.string().trim().min(10).max(2000),
  // Optional. Adds https:// if the visitor typed "mysite.com", and only allows http(s)
  website: z
    .string()
    .trim()
    .max(200)
    .transform((value) =>
      value && !/^https?:\/\//i.test(value) ? `https://${value}` : value,
    )
    .pipe(z.union([z.literal(""), z.url({ protocol: /^https?$/ })]))
    .optional(),
});

const router = Router();

router.post("/", contactRateLimiter, async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);

  if (!parsed.success) {
    sendErrorResponse(
      res,
      400,
      "Please check the form and try again.",
      z.flattenError(parsed.error).fieldErrors,
    );
    return;
  }

  // An empty website means "not provided"
  const data = { ...parsed.data, website: parsed.data.website || undefined };

  // Save first, so the message survives even if the email provider is down
  const contact = await Contact.create(data);

  let emailStatus: "sent" | "failed" = "sent";
  try {
    await sendContactEmail(data);
  } catch (error) {
    emailStatus = "failed";
    logError(error, "Contact notification email failed", {
      contactId: contact.id,
    });
  }

  await Contact.updateOne({ _id: contact._id }, { emailStatus }).catch(
    (error: unknown) =>
      logError(error, "Could not update contact email status", {
        contactId: contact.id,
      }),
  );

  sendSuccessResponse(res, 201, "Thanks! Your message has been received.");
});

export default router;