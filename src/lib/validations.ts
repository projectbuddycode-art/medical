import { z } from "zod";
import { CLASSIFICATIONS } from "./classifications";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const administratorAccountSchema = z
  .object({
    currentPassword: z.string().min(1, "Enter your current password."),
    name: z.string().trim().min(2, "Enter a name.").max(120),
    email: z.string().trim().email("Enter a valid email address.").max(254),
    newPassword: z.string().max(128).optional().default(""),
    confirmPassword: z.string().max(128).optional().default(""),
  })
  .superRefine((data, context) => {
    if (data.newPassword && data.newPassword.length < 12) {
      context.addIssue({
        code: "custom",
        path: ["newPassword"],
        message: "A new password must be at least 12 characters.",
      });
    }
    if (data.newPassword !== data.confirmPassword) {
      context.addIssue({
        code: "custom",
        path: ["confirmPassword"],
        message: "The new passwords do not match.",
      });
    }
  });

export const enquirySchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  email: z.string().trim().email("Enter a valid email address."),
  city: z.string().trim().min(2, "Enter your city.").max(80),
  notes: z.string().trim().max(2000).optional().default(""),
  consent: z.literal(true, {
    error: "Consent is required before we can receive your enquiry.",
  }),
});

export const prescriptionSchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your name.").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  email: z.string().trim().email("Enter a valid email address."),
  city: z.string().trim().min(2, "Enter your city.").max(80),
  notes: z.string().trim().max(2000).optional().default(""),
  enquiryReference: z.string().trim().max(40).optional().default(""),
  consentPrivacy: z.literal(true, {
    error: "Privacy consent is required.",
  }),
  consentReviewOnly: z.literal(true, {
    error: "You must acknowledge that an upload is not an approved supply.",
  }),
  consentDataUse: z.literal(true, {
    error: "Data-use consent is required.",
  }),
});

export const ALLOWED_PRESCRIPTION_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
] as const;

export const MAX_PRESCRIPTION_BYTES = 5 * 1024 * 1024;

export function validatePrescriptionFile(file: File | null) {
  if (!file || file.size === 0) {
    return "Please attach a prescription as PDF, JPG or PNG.";
  }
  if (file.size > MAX_PRESCRIPTION_BYTES) {
    return "The file must be 5 MB or smaller.";
  }
  const allowed =
    ALLOWED_PRESCRIPTION_TYPES.includes(
      file.type as (typeof ALLOWED_PRESCRIPTION_TYPES)[number],
    ) || /\.(pdf|jpe?g|png)$/i.test(file.name);
  if (!allowed) {
    return "Only PDF, JPG and PNG files are accepted.";
  }
  return null;
}

export const productSchema = z.object({
  name: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(160),
  sku: z.string().trim().min(2).max(40),
  genericName: z.string().trim().max(160).optional().default(""),
  manufacturer: z.string().trim().min(2).max(160),
  packSize: z.string().trim().min(1).max(80),
  description: z.string().trim().min(10).max(4000),
  warning: z.string().trim().max(2000).optional().default(""),
  categoryId: z.string().min(1),
  brandId: z.string().min(1),
  classification: z.enum(CLASSIFICATIONS),
  image: z.string().min(1),
  isNew: z.boolean().optional().default(false),
  isFeatured: z.boolean().optional().default(false),
  priceInPaise: z.number().int().nonnegative().nullable(),
  mrpInPaise: z.number().int().nonnegative().nullable(),
  inventoryStatus: z.string().min(1),
});

export const settingsSchema = z.object({
  legalName: z.string().trim().min(2).max(200),
  tradingName: z.string().trim().min(2).max(120),
  premisesAddress: z.string().trim().min(4).max(400),
  city: z.string().trim().max(80),
  state: z.string().trim().max(80),
  pincode: z.string().trim().max(12),
  phone: z.string().trim().max(20),
  email: z.string().trim().email(),
  workingHours: z.string().trim().max(200),
  drugLicenceNumber: z.string().trim().max(80),
  drugLicenceValidity: z.string().trim().max(80),
  licenceVerified: z.boolean(),
  pharmacistName: z.string().trim().max(120),
  pharmacistRegNo: z.string().trim().max(80),
  pharmacistRegCouncil: z.string().trim().max(120),
  pharmacistVerified: z.boolean(),
  gstin: z.string().trim().max(20).optional().default(""),
  announcementText: z.string().trim().max(240),
  supportPhone: z.string().trim().max(20),
  supportEmail: z.string().trim().email(),
  grievanceOfficer: z.string().trim().max(120),
  grievanceEmail: z.string().trim().email(),
  privacyContact: z.string().trim().email(),
  onlineDispensingEnabled: z.boolean(),
  enquiryFirstMode: z.boolean(),
});

export const scheduleH1Schema = z.object({
  patientName: z.string().trim().min(2).max(120),
  patientAddress: z.string().trim().min(4).max(400),
  prescriberName: z.string().trim().min(2).max(120),
  prescriberRegNo: z.string().trim().min(2).max(80),
  medicineName: z.string().trim().min(2).max(160),
  quantity: z.string().trim().min(1).max(80),
});

export const scheduleXSchema = z.object({
  patientName: z.string().trim().min(2).max(120),
  prescriberName: z.string().trim().min(2).max(120),
  medicineName: z.string().trim().min(2).max(160),
  duplicatePrescriptionKept: z.literal(true, {
    error: "A duplicate prescription record must be retained for Schedule X.",
  }),
});
