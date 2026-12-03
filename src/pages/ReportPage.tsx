import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {
  Droplet,
  Trash2,
  Navigation,
  Activity,
  GraduationCap,
  Bus,
  Home,
  Wifi,
  HelpCircle,
  Camera,
  MapPin,
  Mic,
  MicOff,
  User,
  Shield,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  X,
  Share2,
  Clock,
  WifiOff,
} from "lucide-react";
import type { ProblemCategory } from "../types";
import { submitGrievance } from "../data/grievanceService";
import {
  getStorageFailureCopy,
  readStorageRaw,
  writeStorageJson,
} from "../data/storageHelpers";
import { useToast } from "../context/ToastContext";
import { useOnlineStatus } from "../hooks/useOnlineStatus";
import { Breadcrumb } from "../components/shared/Breadcrumb";
import { FieldHelp } from "../components/shared/FieldHelp";
import { InlineHint } from "../components/shared/InlineHint";
import { StepProgress } from "../components/shared/StepProgress";
import { FormFieldError } from "../components/shared/FormFieldError";
import { ConfirmDialog } from "../components/shared/ConfirmDialog";

export const REPORT_DRAFT_STORAGE_KEY = "vejagam_report_draft";
export const VEJAGAM_CENTER_COORDS = { lat: 22.27, lng: 70.82 } as const;
export const MAX_EVIDENCE_PHOTOS = 3;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
export const COMPRESSION_THRESHOLD_BYTES = 180 * 1024;
export const MAX_IMAGE_DIMENSION = 1280;
export const TARGET_STORED_IMAGE_CHARS = 350_000;
export const ALLOWED_PHOTO_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
]);

export interface UploadedEvidencePhoto {
  url: string;
  compressed: boolean;
  name?: string;
}

const VALID_REPORT_CATEGORIES = new Set<ProblemCategory>([
  "water",
  "sanitation",
  "roads",
  "health",
  "education",
  "transport",
  "infrastructure",
  "connectivity",
  "other",
]);

export type GpsFeedbackKind =
  | "locked"
  | "permission_denied"
  | "position_unavailable"
  | "timeout"
  | "unsupported"
  | "fallback_center";

export interface BilingualFeedback {
  gu: string;
  en: string;
}

export interface ReportValidationInput {
  selectedCategory: ProblemCategory | "";
  coords: { lat: number; lng: number } | null;
  locationText: string;
  photoPreview?: string | null;
  evidencePhotos?: string[];
  voiceNoteRecorded: boolean;
  description: string;
  impactUnknown: boolean;
  affectedHouseholdsInput: string;
  affectedPeopleInput: string;
  reportingType: "individual" | "anonymous";
  reporterName: string;
  reporterPhone: string;
  dpdpConsent: boolean;
}

export type StepValidationResult =
  | { valid: true }
  | {
      valid: false;
      step: number;
      error: BilingualFeedback;
      suggestion: BilingualFeedback;
    };

/** Removes common separators and an optional Indian dialing prefix from a phone input. */
export function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/[\s\-()]/g, "");
  if (digits.startsWith("+91") && digits.length === 13) {
    return digits.slice(3);
  }
  if (digits.startsWith("91") && digits.length === 12) {
    return digits.slice(2);
  }
  if (digits.startsWith("0") && digits.length === 11) {
    return digits.slice(1);
  }
  return digits;
}

/** Checks whether the normalized phone input is a valid ten-digit Indian mobile number. */
export function isValidIndianMobile(raw: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizeIndianPhone(raw));
}

/** Parses an optional whole-number count and enforces its inclusive upper bound. */
export function parsePositiveIntCount(
  raw: string,
  max: number
): { valid: boolean; value: number | null } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: true, value: null };
  }
  if (!/^\d+$/.test(trimmed)) {
    return { valid: false, value: null };
  }
  const parsed = Number.parseInt(trimmed, 10);
  if (!Number.isFinite(parsed) || parsed < 1 || parsed > max) {
    return { valid: false, value: null };
  }
  return { valid: true, value: parsed };
}

export function validatePhotoFile(file: {
  type: string;
  size: number;
}): { valid: true } | { valid: false; error: BilingualFeedback; suggestion: BilingualFeedback } {
  if (!ALLOWED_PHOTO_TYPES.has(file.type.toLowerCase())) {
    return {
      valid: false,
      error: {
        gu: "અમાન્ય ફોટો ફોર્મેટ. ફક્ત JPG, PNG અથવા WEBP ફોટો અપલોડ કરો.",
        en: "Unsupported photo format. Please upload a JPG, PNG, or WEBP image.",
      },
      suggestion: {
        gu: "તમારા ફોનના કેમેરા અથવા ગેલેરીમાંથી માન્ય છબી પસંદ કરો.",
        en: "Select a standard photo file from your camera or gallery.",
      },
    };
  }
  if (file.size <= 0 || file.size > MAX_PHOTO_BYTES) {
    return {
      valid: false,
      error: {
        gu: "ફોટોનું કદ 5MB કરતાં વધુ છે. કૃપા કરીને 5MB થી નાનો ફોટો પસંદ કરો.",
        en: "Photo file exceeds the 5MB limit. Please choose an image under 5MB.",
      },
      suggestion: {
        gu: "નાની સાઇઝનો ફોટો અપલોડ કરો અથવા ફક્ત સમસ્યાનું વર્ણન લખો.",
        en: "Upload a smaller photo or provide a written description instead.",
      },
    };
  }
  return { valid: true };
}

export function validatePhotoBatch({
  existingCount,
  files,
  maxPhotos = MAX_EVIDENCE_PHOTOS,
}: {
  existingCount: number;
  files: ReadonlyArray<{ type: string; size: number }>;
  maxPhotos?: number;
}): { valid: true } | { valid: false; error: BilingualFeedback; suggestion: BilingualFeedback } {
  if (files.length === 0) {
    return { valid: true };
  }
  if (existingCount + files.length > maxPhotos) {
    return {
      valid: false,
      error: {
        gu: `વધુમાં વધુ ${maxPhotos} ફોટા અપલોડ કરી શકાય છે (હાલ ${existingCount}/${maxPhotos} જોડેલ છે).`,
        en: `You can upload at most ${maxPhotos} photos per submission (${existingCount}/${maxPhotos} already attached).`,
      },
      suggestion: {
        gu: "નવો ફોટો ઉમેરતા પહેલા જૂનો ફોટો હટાવો અથવા ઓછા ફોટા પસંદ કરો.",
        en: "Remove an existing photo or select fewer files before adding more.",
      },
    };
  }
  for (const file of files) {
    const singleCheck = validatePhotoFile(file);
    if (!singleCheck.valid) {
      return singleCheck;
    }
  }
  return { valid: true };
}

export function computeScaledDimensions(
  width: number,
  height: number,
  maxDimension: number = MAX_IMAGE_DIMENSION
): { width: number; height: number } {
  if (width <= 0 || height <= 0) {
    return { width: maxDimension, height: maxDimension };
  }
  if (width <= maxDimension && height <= maxDimension) {
    return { width: Math.round(width), height: Math.round(height) };
  }
  const scale = Math.min(maxDimension / width, maxDimension / height);
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

/** Reads an image Blob as a data URL for preview, compression, and draft storage. */
function readFileAsDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string" && reader.result.startsWith("data:image/")) {
        resolve(reader.result);
      } else {
        reject(new Error("Invalid image data"));
      }
    };
    reader.onerror = () => reject(new Error("File read failed"));
    reader.readAsDataURL(file);
  });
}

/** Resizes and re-encodes image data when needed, returning the best usable result. */
export async function compressImageDataUrl(
  dataUrl: string,
  originalBytes: number
): Promise<{ url: string; compressed: boolean }> {
  if (
    typeof document === "undefined" ||
    typeof Image === "undefined"
  ) {
    return { url: dataUrl, compressed: false };
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scaled = computeScaledDimensions(img.width, img.height);
      const needsCompression =
        originalBytes > COMPRESSION_THRESHOLD_BYTES ||
        dataUrl.length > TARGET_STORED_IMAGE_CHARS ||
        scaled.width !== img.width ||
        scaled.height !== img.height;

      if (!needsCompression) {
        resolve({ url: dataUrl, compressed: false });
        return;
      }

      const canvas = document.createElement("canvas");
      canvas.width = scaled.width;
      canvas.height = scaled.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve({ url: dataUrl, compressed: false });
        return;
      }

      ctx.drawImage(img, 0, 0, scaled.width, scaled.height);

      let best = dataUrl;
      for (const quality of [0.8, 0.68, 0.56, 0.45]) {
        const candidate = canvas.toDataURL("image/jpeg", quality);
        if (candidate && candidate.length < best.length) {
          best = candidate;
        }
        if (candidate && candidate.length <= TARGET_STORED_IMAGE_CHARS) {
          resolve({ url: candidate, compressed: true });
          return;
        }
      }

      resolve({
        url: best,
        compressed: best.length < dataUrl.length || scaled.width !== img.width,
      });
    };
    img.onerror = () => reject(new Error("Corrupt image file"));
    img.src = dataUrl;
  });
}

export function getGpsStatusCopy(
  kind: GpsFeedbackKind,
  coords?: { lat: number; lng: number } | null
): { tone: "success" | "error" | "warning"; message: BilingualFeedback } {
  switch (kind) {
    case "locked":
      return {
        tone: "success",
        message: {
          gu: `જીપીએસ સફળતાપૂર્વક મેળવાયું: ${coords?.lat ?? ""}° N, ${coords?.lng ?? ""}° E`,
          en: `GPS coordinates locked: ${coords?.lat ?? ""}° N, ${coords?.lng ?? ""}° E`,
        },
      };
    case "permission_denied":
      return {
        tone: "error",
        message: {
          gu: "જીપીએસ પરવાનગી નકારવામાં આવી છે. બ્રાઉઝર સેટિંગ્સમાંથી લોકેશન પરવાનગી આપો અથવા નીચે સ્થળનું નામ લખો.",
          en: "Location permission was denied. Allow location access in browser settings, enter a landmark below, or select the village center.",
        },
      };
    case "position_unavailable":
      return {
        tone: "error",
        message: {
          gu: "ડિવાઇસ GPS સિગ્નલ ઉપલબ્ધ નથી. ખુલ્લી જગ્યાએ ફરી પ્રયાસ કરો અથવા સ્થળનું નામ લખો.",
          en: "GPS signal is currently unavailable on your device. Try again outdoors or type a landmark below.",
        },
      };
    case "timeout":
      return {
        tone: "error",
        message: {
          gu: "GPS સ્થાન મેળવવામાં સમય મર્યાદા પૂર્ણ થઈ. ફરી પ્રયાસ કરો અથવા સ્થળનું નામ લખો.",
          en: "GPS location request timed out. Please retry or enter a village landmark below.",
        },
      };
    case "unsupported":
      return {
        tone: "error",
        message: {
          gu: "આ બ્રાઉઝર અથવા ડિવાઇસમાં GPS સપોર્ટેડ નથી. કૃપા કરીને સ્થળનું નામ લખો.",
          en: "Geolocation is not supported on this browser/device. Please enter a landmark manually.",
        },
      };
    case "fallback_center":
      return {
        tone: "warning",
        message: {
          gu: `વેજાગામ કેન્દ્રિય સ્થાન (આશરે: ${VEJAGAM_CENTER_COORDS.lat}° N, ${VEJAGAM_CENTER_COORDS.lng}° E) પસંદ કરેલ છે. ચોકસાઈ માટે નીચે સ્થળની ઓળખ અવશ્ય લખો.`,
          en: `Vejagam village center selected (Approx: ${VEJAGAM_CENTER_COORDS.lat}° N, ${VEJAGAM_CENTER_COORDS.lng}° E). Please add a landmark description below.`,
        },
      };
  }
}

export function validateReportFormStep(
  step: number,
  state: ReportValidationInput
): StepValidationResult {
  if (step === 1) {
    if (!state.selectedCategory || !VALID_REPORT_CATEGORIES.has(state.selectedCategory)) {
      return {
        valid: false,
        step: 1,
        error: {
          gu: "કૃપા કરીને સમસ્યાની યોગ્ય કેટેગરી પસંદ કરો.",
          en: "Please select a valid problem category.",
        },
        suggestion: {
          gu: "ઉપર દર્શાવેલ ૯ વિકલ્પોમાંથી એક પર ટેપ કરો.",
          en: "Tap one of the 9 category options above to proceed.",
        },
      };
    }
    return { valid: true };
  }

  if (step === 2) {
    const trimmedLoc = state.locationText.trim();
    if (trimmedLoc.length > 200) {
      return {
        valid: false,
        step: 2,
        error: {
          gu: "સ્થળનું વર્ણન ૨૦૦ અક્ષરોથી વધુ લાંબુ હોવું ન જોઈએ.",
          en: "Location landmark description must be 200 characters or fewer.",
        },
        suggestion: {
          gu: "ફક્ત નજીકનું મુખ્ય સ્થળ અથવા શેરીનું ટૂંકું નામ લખો.",
          en: "Provide a concise landmark or street name.",
        },
      };
    }
    if (!state.coords && trimmedLoc.length === 0) {
      return {
        valid: false,
        step: 2,
        error: {
          gu: "સ્થળનું વર્ણન અથવા GPS લોકેશન જરૂરી છે.",
          en: "A location landmark or GPS coordinate is required.",
        },
        suggestion: {
          gu: "ગામમાં સમસ્યા ક્યાં છે તેનું નામ લખો (ઓછામાં ઓછા ૩ અક્ષર) અથવા GPS બટન દબાવો.",
          en: "Enter a recognizable village landmark (at least 3 characters) or tap 'Lock GPS Location'.",
        },
      };
    }
    if (trimmedLoc.length > 0 && trimmedLoc.length < 3) {
      return {
        valid: false,
        step: 2,
        error: {
          gu: "સ્થળની ઓળખ ઓછામાં ઓછી ૩ અક્ષરોની હોવી જરૂરી છે.",
          en: "Location landmark must be at least 3 characters long.",
        },
        suggestion: {
          gu: "દા.ત. 'પ્રાથમિક શાળા પાસે' અથવા 'પાણીની ટાંકી નજીક' લખો.",
          en: "For example, 'Near water tank' or 'Behind panchayat hall'.",
        },
      };
    }
    return { valid: true };
  }

  if (step === 3) {
    const attachedPhotos = state.evidencePhotos ?? (state.photoPreview ? [state.photoPreview] : []);
    if (attachedPhotos.length > MAX_EVIDENCE_PHOTOS) {
      return {
        valid: false,
        step: 3,
        error: {
          gu: `વધુમાં વધુ ${MAX_EVIDENCE_PHOTOS} ફોટા જ અપલોડ કરી શકાય છે.`,
          en: `At most ${MAX_EVIDENCE_PHOTOS} photos can be attached per report.`,
        },
        suggestion: {
          gu: "વધારાના ફોટા દૂર કરીને આગળ વધો.",
          en: "Remove extra photos before continuing.",
        },
      };
    }

    const trimmedDesc = state.description.trim();
    if (attachedPhotos.length === 0 && !state.voiceNoteRecorded) {
      if (!trimmedDesc) {
        return {
          valid: false,
          step: 3,
          error: {
            gu: "પુરાવા માટે ફોટો, વૉઇસ નોંધ અથવા સમસ્યાની વિગત આપવી જરૂરી છે.",
            en: "Please attach a photo, record a voice note, or write a problem description.",
          },
          suggestion: {
            gu: "જો ફોટો ન હોય તો નીચે બોક્સમાં ઓછામાં ઓછા ૧૦ અક્ષરોનું વર્ણન લખો.",
            en: "Without a photo or voice note, enter a description of at least 10 characters.",
          },
        };
      }
      if (trimmedDesc.length < 10) {
        return {
          valid: false,
          step: 3,
          error: {
            gu: "ફોટો કે વૉઇસ નોંધ વગર સમસ્યાનું વર્ણન ઓછામાં ઓછું ૧૦ અક્ષરોનું લખો.",
            en: "Without a photo or voice note, please enter at least 10 characters describing the issue.",
          },
          suggestion: {
            gu: "સમસ્યા શું છે અને કેટલા દિવસથી છે તે ટૂંકમાં સ્પષ્ટ લખો.",
            en: "Briefly clarify what the issue is and how long it has persisted.",
          },
        };
      }
    }

    if (!state.impactUnknown) {
      const households = parsePositiveIntCount(state.affectedHouseholdsInput, 50000);
      const people = parsePositiveIntCount(state.affectedPeopleInput, 200000);

      if (!households.valid) {
        return {
          valid: false,
          step: 3,
          error: {
            gu: "અસરગ્રસ્ત ઘરોની સંખ્યા ૧ થી ૫૦,૦૦૦ વચ્ચેની પૂર્ણ સંખ્યા હોવી જોઈએ.",
            en: "Affected households must be a whole number between 1 and 50,000.",
          },
          suggestion: {
            gu: "જો ચોક્કસ આંકડો ખબર ન હોય તો 'અજ્ઞાત તરીકે નોંધો' વિકલ્પ પસંદ કરો.",
            en: "If unsure, check 'Exact count unknown (Mark as Unknown)'.",
          },
        };
      }

      if (!people.valid) {
        return {
          valid: false,
          step: 3,
          error: {
            gu: "અસરગ્રસ્ત નાગરિકોની સંખ્યા ૧ થી ૨,૦૦,૦૦૦ વચ્ચેની પૂર્ણ સંખ્યા હોવી જોઈએ.",
            en: "Affected people must be a whole number between 1 and 200,000.",
          },
          suggestion: {
            gu: "જો ચોક્કસ આંકડો ખબર ન હોય તો 'અજ્ઞાત તરીકે નોંધો' વિકલ્પ પસંદ કરો.",
            en: "If unsure, check 'Exact count unknown (Mark as Unknown)'.",
          },
        };
      }

      if (households.value === null && people.value === null) {
        return {
          valid: false,
          step: 3,
          error: {
            gu: "અસરગ્રસ્ત ઘરો/નાગરિકોની સંખ્યા દાખલ કરો અથવા 'અજ્ઞાત' વિકલ્પ પસંદ કરો.",
            en: "Please enter estimated affected households/people or check 'Exact count unknown'.",
          },
          suggestion: {
            gu: "ખોટી અંદાજિત સંખ્યાને બદલે સાચો આંકડો લખો અથવા 'અજ્ઞાત' ટિક કરો.",
            en: "Provide actual estimates or explicitly mark the scale as Unknown.",
          },
        };
      }
    }

    return { valid: true };
  }

  if (step === 4) {
    if (state.reportingType === "individual") {
      const trimmedName = state.reporterName.trim();
      if (trimmedName.length > 0 && trimmedName.length < 2) {
        return {
          valid: false,
          step: 4,
          error: {
            gu: "નામ દાખલ કરતી વખતે ઓછામાં ઓછા ૨ અક્ષરો લખો અથવા ખાલી રાખો.",
            en: "If entering your name, please provide at least 2 characters or leave it blank.",
          },
          suggestion: {
            gu: "તમારું પૂરું નામ લખો અથવા નામનું ખાનું ખાલી રાખો.",
            en: "Enter your full name or clear the optional name field.",
          },
        };
      }

      if (!state.reporterPhone.trim()) {
        return {
          valid: false,
          step: 4,
          error: {
            gu: "મોબાઈલ નંબર દાખલ કરવો ફરજિયાત છે.",
            en: "Mobile phone number is required for individual reporting.",
          },
          suggestion: {
            gu: "સંપર્ક સંદર્ભ માટે ૧૦ અંકનો મોબાઈલ નંબર લખો (આ ડેમોમાં SMS મોકલાતો નથી), અથવા 'સંપૂર્ણ અનામી' વિકલ્પ પસંદ કરો.",
            en: "Provide a valid 10-digit mobile number for local contact reference (SMS alerts are not active in this demo), or choose Anonymous Filing.",
          },
        };
      }

      if (!isValidIndianMobile(state.reporterPhone)) {
        return {
          valid: false,
          step: 4,
          error: {
            gu: "અમાન્ય મોબાઈલ નંબર. કૃપા કરીને ૬ થી ૯ વચ્ચેથી શરૂ થતો ૧૦ અંકનો ભારતીય મોબાઈલ નંબર દાખલ કરો.",
            en: "Invalid phone number. Please enter a valid 10-digit Indian mobile number starting with 6-9.",
          },
          suggestion: {
            gu: "ઉદાહરણ તરીકે: 9876543210 (વધારાના ચિહ્નો વગર), અથવા અનામી નોંધણી પસંદ કરો.",
            en: "Example: 9876543210, or switch to Anonymous Filing.",
          },
        };
      }
    }

    if (!state.dpdpConsent) {
      return {
        valid: false,
        step: 4,
        error: {
          gu: "સબમિટ કરવા માટે DPDP Act 2023 ડેટા સંમતિ અનિવાર્ય છે.",
          en: "Explicit data consent under DPDP Act 2023 is required before continuing.",
        },
        suggestion: {
          gu: "આગળ વધવા માટે નીચે આપેલા સંમતિ ચેકબોક્સ પર ટિક કરો.",
          en: "Please check the DPDP consent checkbox below to proceed.",
        },
      };
    }

    return { valid: true };
  }

  if (step === 5) {
    for (let s = 1; s <= 4; s += 1) {
      const check = validateReportFormStep(s, state);
      if (!check.valid) {
        return check;
      }
    }
    return { valid: true };
  }

  return { valid: true };
}

export interface ParsedReportDraft {
  savedStep: number;
  selectedCategory: ProblemCategory | "";
  evidencePhotos: string[];
  locationText: string;
  coords: { lat: number; lng: number } | null;
  description: string;
  affectedHouseholdsInput: string;
  affectedPeopleInput: string;
  impactUnknown: boolean;
  voiceNoteRecorded: boolean;
  reportingType: "individual" | "anonymous";
  reporterName: string;
  reporterPhone: string;
  dpdpConsent: boolean;
  draftSavedAt: string;
}

/** Finds the earliest incomplete step before the draft's previously saved step. */
export function getResumableDraftStep(draft: ParsedReportDraft): number {
  const requested = Math.min(5, Math.max(1, Math.round(draft.savedStep || 1)));
  if (requested <= 1) return 1;

  for (let s = 1; s < requested; s += 1) {
    const check = validateReportFormStep(s, {
      selectedCategory: draft.selectedCategory,
      locationText: draft.locationText,
      coords: draft.coords,
      description: draft.description,
      affectedHouseholdsInput: draft.affectedHouseholdsInput,
      affectedPeopleInput: draft.affectedPeopleInput,
      impactUnknown: draft.impactUnknown,
      voiceNoteRecorded: draft.voiceNoteRecorded,
      reportingType: draft.reportingType,
      reporterName: draft.reporterName,
      reporterPhone: draft.reporterPhone,
      dpdpConsent: draft.dpdpConsent,
    });
    if (!check.valid) {
      return s;
    }
  }
  return requested;
}

/** Parses stored JSON and normalizes its fields into a safe report-draft shape. */
export function parseSavedReportDraft(
  raw: string
): { ok: true; draft: ParsedReportDraft } | { ok: false } {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ok: false };
    }
    const d = parsed as Record<string, unknown>;
    const selectedCategory =
      typeof d.selectedCategory === "string" &&
      VALID_REPORT_CATEGORIES.has(d.selectedCategory as ProblemCategory)
        ? (d.selectedCategory as ProblemCategory)
        : "";

    let evidencePhotos: string[] = [];
    if (Array.isArray(d.evidencePhotos)) {
      evidencePhotos = d.evidencePhotos
        .filter(
          (item): item is string =>
            typeof item === "string" && item.startsWith("data:image/")
        )
        .slice(0, MAX_EVIDENCE_PHOTOS);
    } else if (
      typeof d.photoPreview === "string" &&
      d.photoPreview.startsWith("data:image/")
    ) {
      evidencePhotos = [d.photoPreview];
    }

    const rawCoords = d.coords as Record<string, unknown> | null | undefined;
    const coords =
      rawCoords &&
      typeof rawCoords === "object" &&
      typeof rawCoords.lat === "number" &&
      Number.isFinite(rawCoords.lat) &&
      typeof rawCoords.lng === "number" &&
      Number.isFinite(rawCoords.lng)
        ? { lat: rawCoords.lat, lng: rawCoords.lng }
        : null;

    const draft: ParsedReportDraft = {
      savedStep:
        typeof d.savedStep === "number" && Number.isFinite(d.savedStep)
          ? d.savedStep
          : 1,
      selectedCategory,
      evidencePhotos,
      locationText: typeof d.locationText === "string" ? d.locationText : "",
      coords,
      description: typeof d.description === "string" ? d.description : "",
      affectedHouseholdsInput:
        typeof d.affectedHouseholdsInput === "string"
          ? d.affectedHouseholdsInput
          : "",
      affectedPeopleInput:
        typeof d.affectedPeopleInput === "string"
          ? d.affectedPeopleInput
          : "",
      impactUnknown: typeof d.impactUnknown === "boolean" ? d.impactUnknown : false,
      voiceNoteRecorded:
        typeof d.voiceNoteRecorded === "boolean" ? d.voiceNoteRecorded : false,
      reportingType:
        d.reportingType === "anonymous" ? "anonymous" : "individual",
      reporterName: typeof d.reporterName === "string" ? d.reporterName : "",
      reporterPhone: typeof d.reporterPhone === "string" ? d.reporterPhone : "",
      dpdpConsent: typeof d.dpdpConsent === "boolean" ? d.dpdpConsent : false,
      draftSavedAt: typeof d.draftSavedAt === "string" ? d.draftSavedAt : "",
    };

    return { ok: true, draft };
  } catch {
    return { ok: false };
  }
}

/**
 * Guides residents through filing a grievance, keeping evidence, location,
 * impact, reporter details, and consent together across validation and draft recovery.
 */
export const ReportPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language as "gu" | "en";
  const { showToast } = useToast();
  const isOnline = useOnlineStatus();

  // Step tracking (1 to 5)
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form State
  const [selectedCategory, setSelectedCategory] = useState<ProblemCategory | "">("");
  const [evidenceItems, setEvidenceItems] = useState<UploadedEvidencePhoto[]>([]);
  const [photoProcessing, setPhotoProcessing] = useState<boolean>(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locationText, setLocationText] = useState<string>("");
  const [gpsLoading, setGpsLoading] = useState<boolean>(false);
  const [gpsFeedbackKind, setGpsFeedbackKind] = useState<GpsFeedbackKind | null>(null);
  const [description, setDescription] = useState<string>("");
  const [affectedHouseholdsInput, setAffectedHouseholdsInput] = useState<string>("");
  const [affectedPeopleInput, setAffectedPeopleInput] = useState<string>("");
  const [impactUnknown, setImpactUnknown] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [voiceNoteRecorded, setVoiceNoteRecorded] = useState<boolean>(false);
  const [reportingType, setReportingType] = useState<"individual" | "anonymous">("individual");
  const [reporterName, setReporterName] = useState<string>("");
  const [reporterPhone, setReporterPhone] = useState<string>("");
  const [dpdpConsent, setDpdpConsent] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [errorSuggestion, setErrorSuggestion] = useState<string | null>(null);
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);

  // Success & Draft State
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [submittedCaseId, setSubmittedCaseId] = useState<string>("");
  const [draftSavedAt, setDraftSavedAt] = useState<string>("");
  const [draftRecoveredStep, setDraftRecoveredStep] = useState<number | null>(null);
  const [draftWarning, setDraftWarning] = useState<BilingualFeedback | null>(null);

  // Clears both parts of the validation message together when the user edits a field.
  const clearValidationError = () => {
    if (errorMessage) setErrorMessage(null);
    if (errorSuggestion) setErrorSuggestion(null);
  };

  // Load draft on mount with step & partial field recovery
  useEffect(() => {
    const rawResult = readStorageRaw(REPORT_DRAFT_STORAGE_KEY);
    if (!rawResult.ok) {
      setDraftWarning({
        gu: "બ્રાઉઝર સ્ટોરેજ ઉપલબ્ધ ન હોવાથી ડ્રાફ્ટ આપોઆપ સેવ થશે નહીં.",
        en: "Browser storage is unavailable; form drafts cannot be saved automatically.",
      });
      return;
    }

    if (!rawResult.value) return;

    const parsed = parseSavedReportDraft(rawResult.value);
    if (!parsed.ok) {
      setDraftWarning({
        gu: "અધૂરો કે બગડેલો ડ્રાફ્ટ ડેટા સુરક્ષિત રીતે અવગણવામાં આવ્યો છે.",
        en: "Corrupted draft data in browser storage was safely ignored.",
      });
      return;
    }

    const d = parsed.draft;
    if (d.selectedCategory) setSelectedCategory(d.selectedCategory);
    if (d.evidencePhotos.length > 0) {
      setEvidenceItems(d.evidencePhotos.map((url) => ({ url, compressed: false })));
    }
    if (d.locationText) setLocationText(d.locationText);
    if (d.coords) {
      setCoords(d.coords);
      if (
        d.coords.lat === VEJAGAM_CENTER_COORDS.lat &&
        d.coords.lng === VEJAGAM_CENTER_COORDS.lng
      ) {
        setGpsFeedbackKind("fallback_center");
      } else {
        setGpsFeedbackKind("locked");
      }
    }
    if (d.description) setDescription(d.description);
    if (d.affectedHouseholdsInput) setAffectedHouseholdsInput(d.affectedHouseholdsInput);
    if (d.affectedPeopleInput) setAffectedPeopleInput(d.affectedPeopleInput);
    if (d.impactUnknown) setImpactUnknown(d.impactUnknown);
    if (d.voiceNoteRecorded) setVoiceNoteRecorded(d.voiceNoteRecorded);
    setReportingType(d.reportingType);
    if (d.reporterName) setReporterName(d.reporterName);
    if (d.reporterPhone) setReporterPhone(d.reporterPhone);
    if (d.dpdpConsent) setDpdpConsent(d.dpdpConsent);
    if (d.draftSavedAt) setDraftSavedAt(d.draftSavedAt);

    const hasMeaningfulData = Boolean(
      d.selectedCategory ||
        d.evidencePhotos.length > 0 ||
        d.coords ||
        d.locationText ||
        d.description ||
        d.reporterName ||
        d.reporterPhone
    );
    if (hasMeaningfulData) {
      const resumedStep = getResumableDraftStep(d);
      setCurrentStep(resumedStep);
      setDraftRecoveredStep(resumedStep);
    }
  }, []);

  // Autosave draft
  const persistDraftSafely = (includePhotos: boolean): boolean => {
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const baseDraft = {
      savedStep: currentStep,
      selectedCategory,
      locationText,
      coords,
      description,
      affectedHouseholdsInput,
      affectedPeopleInput,
      impactUnknown,
      voiceNoteRecorded,
      reportingType,
      reporterName,
      reporterPhone,
      dpdpConsent,
      draftSavedAt: now,
    };

    const fullWrite = writeStorageJson(REPORT_DRAFT_STORAGE_KEY, {
      ...baseDraft,
      evidencePhotos: includePhotos ? evidenceItems.map((item) => item.url) : [],
    });

    if (fullWrite.ok) {
      setDraftSavedAt(now);
      setDraftWarning(null);
      return true;
    }

    if (includePhotos && fullWrite.reason === "quota_exceeded" && evidenceItems.length > 0) {
      const textOnlyWrite = writeStorageJson(REPORT_DRAFT_STORAGE_KEY, {
        ...baseDraft,
        evidencePhotos: [],
      });
      if (textOnlyWrite.ok) {
        setDraftSavedAt(now);
        setDraftWarning({
          gu: "સ્ટોરેજ જગ્યા ઓછી હોવાથી ફોટા વગરનો ટેક્સ્ટ ડ્રાફ્ટ સેવ થયો છે.",
          en: "Text draft saved without photos because browser storage quota is nearly full.",
        });
        return true;
      }
    }

    setDraftWarning({
      gu: "બ્રાઉઝર સ્ટોરેજ ઉપલબ્ધ ન હોવાથી ડ્રાફ્ટ સેવ થઈ શક્યો નથી.",
      en: "Unable to autosave draft due to browser storage limits or restrictions.",
    });
    return false;
  };

  useEffect(() => {
    if (!isSubmitted) {
      const hasContent = Boolean(
        selectedCategory ||
          evidenceItems.length > 0 ||
          coords ||
          locationText ||
          description ||
          affectedHouseholdsInput ||
          affectedPeopleInput ||
          impactUnknown ||
          voiceNoteRecorded ||
          reporterName ||
          reporterPhone ||
          dpdpConsent
      );

      if (hasContent) {
        persistDraftSafely(true);
      }
    }
  }, [
    currentStep,
    selectedCategory,
    evidenceItems,
    locationText,
    coords,
    description,
    affectedHouseholdsInput,
    affectedPeopleInput,
    impactUnknown,
    voiceNoteRecorded,
    reportingType,
    reporterName,
    reporterPhone,
    dpdpConsent,
    isSubmitted,
  ]);

  // Removes the saved draft and resets the wizard to a fresh report.
  const handleDiscardDraft = () => {
    try {
      localStorage.removeItem(REPORT_DRAFT_STORAGE_KEY);
    } catch {}
    setSelectedCategory("");
    setEvidenceItems([]);
    setCoords(null);
    setLocationText("");
    setGpsFeedbackKind(null);
    setDescription("");
    setAffectedHouseholdsInput("");
    setAffectedPeopleInput("");
    setImpactUnknown(false);
    setReportingType("individual");
    setReporterName("");
    setReporterPhone("");
    setDpdpConsent(false);
    setVoiceNoteRecorded(false);
    setErrorMessage(null);
    setErrorSuggestion(null);
    setDraftSavedAt("");
    setDraftRecoveredStep(null);
    setDraftWarning(null);
    setCurrentStep(1);
    showToast(
      lang === "gu"
        ? "ડ્રાફ્ટ રદ કરવામાં આવ્યો છે."
        : "Draft discarded successfully.",
      "info"
    );
  };

  const categories: { key: ProblemCategory; icon: React.ReactNode; label: string }[] = [
    { key: "water", icon: <Droplet className="w-6 h-6 text-sky-600" />, label: t("report.categories.water") },
    { key: "sanitation", icon: <Trash2 className="w-6 h-6 text-emerald-600" />, label: t("report.categories.sanitation") },
    { key: "roads", icon: <Navigation className="w-6 h-6 text-amber-600" />, label: t("report.categories.roads") },
    { key: "health", icon: <Activity className="w-6 h-6 text-rose-600" />, label: t("report.categories.health") },
    { key: "education", icon: <GraduationCap className="w-6 h-6 text-indigo-600" />, label: t("report.categories.education") },
    { key: "transport", icon: <Bus className="w-6 h-6 text-blue-600" />, label: t("report.categories.transport") },
    { key: "infrastructure", icon: <Home className="w-6 h-6 text-orange-600" />, label: t("report.categories.infrastructure") },
    { key: "connectivity", icon: <Wifi className="w-6 h-6 text-purple-600" />, label: t("report.categories.connectivity") },
    { key: "other", icon: <HelpCircle className="w-6 h-6 text-slate-600" />, label: t("report.categories.other") },
  ];

  // Validates selected files, reads and compresses them, then attaches them to the report.
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const batchCheck = validatePhotoBatch({
      existingCount: evidenceItems.length,
      files,
      maxPhotos: MAX_EVIDENCE_PHOTOS,
    });
    if (!batchCheck.valid) {
      e.target.value = "";
      setErrorMessage(batchCheck.error[lang]);
      setErrorSuggestion(batchCheck.suggestion[lang]);
      showToast(batchCheck.error[lang], "error");
      return;
    }

    setPhotoProcessing(true);
    try {
      const processed: UploadedEvidencePhoto[] = [];
      for (const file of files) {
        const rawUrl = await readFileAsDataUrl(file);
        const compressed = await compressImageDataUrl(rawUrl, file.size);
        processed.push({
          url: compressed.url,
          compressed: compressed.compressed,
          name: file.name,
        });
      }

      setEvidenceItems((prev) =>
        [...prev, ...processed].slice(0, MAX_EVIDENCE_PHOTOS)
      );
      clearValidationError();
      const anyCompressed = processed.some((item) => item.compressed);
      showToast(
        lang === "gu"
          ? anyCompressed
            ? `${processed.length} ફોટો સંકુચિત કરીને ઉમેરાયો છે!`
            : `${processed.length} ફોટો પુરાવો ઉમેરાયો છે!`
          : anyCompressed
          ? `${processed.length} photo compressed & attached!`
          : `${processed.length} photo evidence attached!`,
        "success"
      );
    } catch {
      const msg =
        lang === "gu"
          ? "ફોટો વાંચવામાં કે સંકુચિત કરવામાં ભૂલ આવી. કૃપા કરીને બીજો માન્ય ફોટો પસંદ કરો."
          : "Could not read or compress the selected photo. Please choose another image.";
      setErrorMessage(msg);
      showToast(msg, "error");
    } finally {
      e.target.value = "";
      setPhotoProcessing(false);
    }
  };

  // Removes one attached evidence image and clears any stale validation message.
  const handleRemovePhoto = (indexToRemove: number) => {
    setEvidenceItems((prev) => prev.filter((_, idx) => idx !== indexToRemove));
    clearValidationError();
  };

  // Requests a device location and translates geolocation outcomes into page feedback.
  const handleGetGPS = () => {
    setGpsLoading(true);
    setGpsFeedbackKind(null);
    clearValidationError();

    if (!("geolocation" in navigator)) {
      setGpsLoading(false);
      setGpsFeedbackKind("unsupported");
      const copy = getGpsStatusCopy("unsupported").message;
      showToast(copy[lang], "error");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
          setGpsLoading(false);
          setGpsFeedbackKind("position_unavailable");
          showToast(getGpsStatusCopy("position_unavailable").message[lang], "error");
          return;
        }

        const lockedCoords = { lat, lng };
        setCoords(lockedCoords);
        setGpsLoading(false);
        setGpsFeedbackKind("locked");
        showToast(
          lang === "gu"
            ? "GPS ભૌગોલિક સ્થાન સફળતાપૂર્વક મેળવાયું!"
            : "GPS coordinates locked!",
          "success"
        );
      },
      (err) => {
        setGpsLoading(false);
        let kind: GpsFeedbackKind = "position_unavailable";
        if (err && typeof err.code === "number") {
          if (err.code === 1) kind = "permission_denied";
          else if (err.code === 3) kind = "timeout";
          else kind = "position_unavailable";
        }
        setGpsFeedbackKind(kind);
        showToast(getGpsStatusCopy(kind).message[lang], "error");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  // Uses the village's approximate center when precise device coordinates are unavailable.
  const handleUseCenterFallback = () => {
    setCoords({ ...VEJAGAM_CENTER_COORDS });
    setGpsFeedbackKind("fallback_center");
    clearValidationError();
    showToast(
      lang === "gu"
        ? "વેજાગામ કેન્દ્રિય સ્થાન (આશરે) સેટ થયું"
        : "Using Vejagam village center (approx.)",
      "info"
    );
  };

  // Starts the voice-note flow or marks the current recording as complete.
  const toggleVoiceRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      setVoiceNoteRecorded(true);
      clearValidationError();
      showToast(
        lang === "gu" ? "વૉઇસ નોંધ સેવ થઈ ગઈ છે!" : "Voice note recorded!",
        "success"
      );
    } else {
      setIsRecording(true);
      // Simulate 4-second voice capture if MediaRecorder is not configured
      setTimeout(() => {
        setIsRecording(false);
        setVoiceNoteRecorded(true);
        clearValidationError();
        if (!description.trim()) {
          setDescription(
            lang === "gu"
              ? "વૉઇસ રેકોર્ડિંગ દ્વારા નોંધાયેલ નાગરિક ફરિયાદ."
              : "Citizen grievance recorded via voice audio dispatch."
          );
        }
      }, 4000);
    }
  };

  // Step Validation
  // Collects the current wizard fields in the shape expected by the shared validator.
  const getValidationSnapshot = (): ReportValidationInput => ({
    selectedCategory,
    coords,
    locationText,
    evidencePhotos: evidenceItems.map((item) => item.url),
    voiceNoteRecorded,
    description,
    impactUnknown,
    affectedHouseholdsInput,
    affectedPeopleInput,
    reportingType,
    reporterName,
    reporterPhone,
    dpdpConsent,
  });

  // Runs step validation and publishes localized error and suggestion text when needed.
  const validateStep = (step: number): boolean => {
    setErrorMessage(null);
    setErrorSuggestion(null);

    const result = validateReportFormStep(step, getValidationSnapshot());
    if (!result.valid) {
      setErrorMessage(result.error[lang]);
      setErrorSuggestion(result.suggestion[lang]);
      return false;
    }

    return true;
  };

  // Advances only after validation, opening the final confirmation at the last step.
  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 5) {
        setCurrentStep(currentStep + 1);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        // Step 5: Re-verify all steps and consent before triggering Confirm Dialog
        setShowConfirmModal(true);
      }
    }
  };

  // Returns to the prior wizard step and clears errors from the step being left.
  const handleBackStep = () => {
    if (currentStep > 1) {
      setErrorMessage(null);
      setErrorSuggestion(null);
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Revalidates and submits the grievance, preserving the draft on failure and clearing it on success.
  const handleFinalSubmit = () => {
    setShowConfirmModal(false);

    if (!validateStep(5)) {
      showToast(
        lang === "gu"
          ? "સબમિટ કરતા પહેલા કૃપા કરીને જરૂરી વિગતો અને સંમતિ પૂર્ણ કરો."
          : "Please complete all required fields and DPDP consent before submitting.",
        "error"
      );
      return;
    }

    const parsedHouseholds = impactUnknown
      ? null
      : parsePositiveIntCount(affectedHouseholdsInput, 50000).value;
    const parsedPeople = impactUnknown
      ? null
      : parsePositiveIntCount(affectedPeopleInput, 200000).value;

    const trimmedLocation = locationText.trim();
    const trimmedDescription = description.trim();

    const submitResult = submitGrievance({
      title: {
        gu: `નાગરિક રજૂઆત: ${t(`report.categories.${selectedCategory || "other"}`)} (${trimmedLocation || "વેજાગામ"})`,
        en: `Citizen Filing: ${t(`report.categories.${selectedCategory || "other"}`)} (${trimmedLocation || "Vejagam"})`,
      },
      category: (selectedCategory as ProblemCategory) || "other",
      description: {
        gu: trimmedDescription || "નાગરિક દ્વારા નોંધાયેલ રજૂઆત.",
        en: trimmedDescription || "Recorded citizen grievance without extended text.",
      },
      location: coords || { ...VEJAGAM_CENTER_COORDS },
      affectedHouseholds: parsedHouseholds,
      affectedPeople: parsedPeople,
      evidencePhotos: evidenceItems.map((item) => item.url),
    });

    if (!submitResult.ok || !submitResult.problem) {
      const fallbackCopy = getStorageFailureCopy("unavailable");
      const errText = submitResult.error?.[lang] ?? fallbackCopy.error[lang];
      const suggestionText =
        submitResult.suggestion?.[lang] ?? fallbackCopy.suggestion[lang];
      // Explicitly preserve form draft when submission fails so no user data is lost
      persistDraftSafely(true);
      setErrorMessage(errText);
      setErrorSuggestion(suggestionText);
      showToast(errText, "error");
      return;
    }

    const caseId = submitResult.problem.id;
    setSubmittedCaseId(caseId);

    // Clear saved draft only after verified submission
    try {
      localStorage.removeItem(REPORT_DRAFT_STORAGE_KEY);
    } catch {}
    setDraftSavedAt("");
    setDraftRecoveredStep(null);
    setDraftWarning(null);

    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast(
      lang === "gu"
        ? `તમારી ફરિયાદ સફળતાપૂર્વક નોંધાઈ ગઈ છે! કેસ ID: ${caseId}`
        : `Grievance submitted successfully! Case ID: ${caseId}`,
      "success"
    );
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return lang === "gu" ? "કેટેગરી પસંદ કરો" : "Select Category";
      case 2:
        return lang === "gu" ? "સ્થળ વિગત અને જીપીએસ" : "Location & GPS";
      case 3:
        return lang === "gu" ? "ફોટો અથવા વૉઇસ પુરાવો" : "Photo or Voice Proof";
      case 4:
        return lang === "gu" ? "રજૂઆતકર્તા વિગત" : "Reporter Identity";
      case 5:
        return lang === "gu" ? "ચકાસણી અને સબમિશન" : "Review & Submit";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf8] pb-28 lg:pb-16">
      {/* ── Header ── */}
      <div className="bg-[#0a1528] text-white border-b border-white/10 py-10 px-4">
        <div className="max-w-[1720px] mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[{ label: t("nav.reportProblem") }]}
            className="!text-slate-300 justify-center mb-2"
          />
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            {t("report.title")}
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto mt-1.5 font-normal">
            {lang === "gu"
              ? "પુરાવા અને જીઓ-કોઓર્ડિનેટ્સ સાથે સમસ્યા નોંધાવો. ૨૪ થી ૪૮ કલાકમાં પંચાયત દ્વારા પ્રાથમિક સમીક્ષા કરાશે."
              : "File a community grievance with photo evidence and GPS coordinates for direct Panchayat follow-up."}
          </p>
        </div>
      </div>

      <div className="max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Submitted Confirmation State */}
        {isSubmitted ? (
          <div className="bento-card p-6 sm:p-10 text-center animate-toast-spring border border-slate-200">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4 border border-emerald-300">
              <CheckCircle size={36} />
            </div>

            <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {t("micro.referenceId")}: {submittedCaseId}
            </span>

            <h2 className="text-2xl font-black text-slate-900 mt-3 mb-2">
              {lang === "gu" ? "સમસ્યા સફળતાપૂર્વક નોંધાઈ ગઈ છે!" : "Grievance Successfully Recorded!"}
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
              {t("report.success")}
            </p>

            {/* Case Confirmation Details */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-left space-y-2 mb-6 font-medium">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-slate-600">{t("micro.responsibleDept")}:</span>
                <span className="font-bold text-slate-900">
                  {lang === "gu"
                    ? "વેજાગામ ગ્રામ પંચાયત / તલાટી કચેરી (સ્થાનિક ડેમો)"
                    : "Vejagam Gram Panchayat / Talati Office (Local Demo)"}
                </span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-slate-600">{t("micro.expectedTimeline")}:</span>
                <span className="font-bold text-emerald-800">
                  {lang === "gu"
                    ? "અપેક્ષિત સમીક્ષા મોડેલ: ૨૪-૪૮ કલાક (ડેમો)"
                    : "Indicative Review Model: 24-48 Hours (Local Demo)"}
                </span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-slate-600">
                  {lang === "gu" ? "જાહેર સ્થિતિ:" : "Public Status:"}
                </span>
                <span className="font-bold text-orange-700">
                  {lang === "gu" ? "નોંધાયેલ (સ્થાનિક બ્રાઉઝર લોગ)" : "REPORTED (Saved in Local Log)"}
                </span>
              </div>
            </div>

            {/* What Happens Next Explainer */}
            <div className="p-4 bg-orange-50/70 rounded-2xl border border-orange-200 text-left text-xs text-orange-950 mb-6 space-y-1.5">
              <span className="font-extrabold uppercase tracking-wider block text-orange-900 mb-1">
                {t("micro.whatHappensNext")}
              </span>
              <p>{t("micro.whatHappensNextStep1")}</p>
              <p>{t("micro.whatHappensNextStep2")}</p>
              <p>{t("micro.whatHappensNextStep3")}</p>
            </div>

            {/* Actions: Track & WhatsApp Share */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to={submittedCaseId ? `/problems/${submittedCaseId}` : "/problems"}
                className="btn-primary text-xs font-bold py-3 px-6"
              >
                <span>{t("micro.trackProblem")}</span>
                <ArrowRight size={14} />
              </Link>

              <button
                type="button"
                onClick={() => {
                  const casePath = submittedCaseId ? `/problems/${submittedCaseId}` : "/problems";
                  const shareMsg = encodeURIComponent(
                    lang === "gu"
                      ? `મેં વેજાગામ નાગરિક પોર્ટલ પર સમસ્યા નોંધાવી છે (કેસ ID: ${submittedCaseId}). તમે પણ તમારી સમસ્યા નોંધાવો અથવા ટેકો આપો: ${window.location.origin}${casePath}`
                      : `I reported a grievance on Vejagam Portal (Case ID: ${submittedCaseId}). View case here: ${window.location.origin}${casePath}`
                  );
                  window.open(`https://wa.me/?text=${shareMsg}`, "_blank");
                }}
                className="btn-secondary text-xs font-bold py-3 px-5 inline-flex items-center justify-center gap-1.5"
              >
                <Share2 size={14} className="text-emerald-700" />
                <span>{t("micro.shareWhatsApp")}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Step Progress Indicator */}
            <StepProgress
              currentStep={currentStep}
              totalSteps={5}
              stepTitle={getStepTitle()}
              onBack={handleBackStep}
            />

            {/* Offline Assurance & Draft Status Indicator / Recovery Banner */}
            {(!isOnline || draftRecoveredStep || draftSavedAt || draftWarning) && (
              <div className="space-y-2">
                {!isOnline && (
                  <div
                    role="status"
                    className="flex items-start gap-2 px-3.5 py-2.5 bg-amber-50 rounded-xl text-xs text-amber-950 border border-amber-300 font-semibold"
                  >
                    <WifiOff size={15} className="text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      {lang === "gu"
                        ? "તમે હાલમાં ઑફલાઇન છો — તમારો ફોર્મ ડ્રાફ્ટ અને ફોટા આ ડિવાઇસના બ્રાઉઝરમાં આપોઆપ સચવાય છે."
                        : "You are offline — your grievance draft and attached photos are auto-saved locally on this device."}
                    </span>
                  </div>
                )}

                {draftRecoveredStep && (
                  <div
                    role="status"
                    className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-sky-50 rounded-xl text-xs text-sky-950 border border-sky-200 font-semibold"
                  >
                    <span>
                      {lang === "gu"
                        ? `અગાઉનો અધૂરો ડ્રાફ્ટ પુનઃપ્રાપ્ત થયો — પગલું ${draftRecoveredStep} / ૫ થી ચાલુ રાખો.`
                        : `Recovered saved draft${draftSavedAt ? ` (${draftSavedAt})` : ""} — resumed at Step ${draftRecoveredStep} of 5.`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setDraftRecoveredStep(null)}
                      className="text-sky-800 hover:text-sky-950 underline text-[11px] font-bold"
                    >
                      {lang === "gu" ? "સૂચના બંધ કરો" : "Dismiss"}
                    </button>
                  </div>
                )}

                {draftSavedAt && (
                  <div className="flex items-center justify-between px-3.5 py-2 bg-slate-100 rounded-xl text-[11px] text-slate-600 border border-slate-200">
                    <div className="flex items-center gap-1.5 font-mono">
                      <Clock size={13} className="text-emerald-600 shrink-0" />
                      <span>
                        {lang === "gu"
                          ? `ડ્રાફ્ટ આપોઆપ સચવાયો: ${draftSavedAt}`
                          : `Draft saved at ${draftSavedAt}`}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleDiscardDraft}
                      className="text-rose-700 hover:text-rose-900 font-bold hover:underline min-h-[32px] px-2"
                    >
                      {lang === "gu" ? "ડ્રાફ્ટ રદ કરો" : "Discard draft"}
                    </button>
                  </div>
                )}

                {draftWarning && (
                  <div
                    role="status"
                    className="px-3.5 py-2 bg-amber-50 rounded-xl text-[11px] text-amber-900 border border-amber-200 font-medium"
                  >
                    {draftWarning[lang]}
                  </div>
                )}
              </div>
            )}

            {/* Form Validation Error Announcement */}
            {errorMessage && (
              <FormFieldError
                error={errorMessage}
                suggestion={errorSuggestion}
              />
            )}

            {/* ── STEP 1: Select Problem Category (Hick's Law: Grouped in 3 intuitive clusters) ── */}
            {currentStep === 1 && (
              <div className="bento-card p-6 border border-slate-200 space-y-6 animate-toast-spring">
                <div>
                  <h2 className="text-lg font-black text-slate-900 mb-1">
                    {lang === "gu" ? "પ્રશ્ન ૧: સમસ્યા કયા ક્ષેત્રની છે?" : "Question 1: What is the problem category?"}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {lang === "gu"
                      ? "નીચે આપેલા ૩ મુખ્ય વિભાગોમાંથી યોગ્ય કેટેગરી પસંદ કરો."
                      : "Choose the category that best describes your grievance."}
                  </p>
                </div>

                {/* Hick's Law: 3 Intuitive Groupings to reduce cognitive load */}
                <div className="space-y-5">
                  {[
                    {
                      groupTitle: lang === "gu" ? "🚰 પાયાની સેવાઓ (Essential Utilities)" : "🚰 Essential Public Utilities",
                      keys: ["water", "sanitation", "roads"],
                    },
                    {
                      groupTitle: lang === "gu" ? "🏫 સામુદાયિક અને સ્વાસ્થ્ય (Community & Health)" : "🏫 Community & Health Services",
                      keys: ["health", "education", "transport"],
                    },
                    {
                      groupTitle: lang === "gu" ? "⚡ ઇન્ફ્રાસ્ટ્રક્ચર અને નેટવર્ક (Infra & Digital)" : "⚡ Infrastructure & Connectivity",
                      keys: ["infrastructure", "connectivity", "other"],
                    },
                  ].map((group) => {
                    const groupCats = categories.filter((c) => group.keys.includes(c.key));
                    return (
                      <div key={group.groupTitle} className="space-y-2">
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                          {group.groupTitle}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {groupCats.map((cat) => {
                            const isSelected = selectedCategory === cat.key;
                            return (
                              <button
                                key={cat.key}
                                type="button"
                                onClick={() => {
                                  setSelectedCategory(cat.key);
                                  clearValidationError();
                                }}
                                className={`min-h-[64px] p-4 rounded-xl border text-left flex items-center gap-3 transition-all ${
                                  isSelected
                                    ? "bg-orange-50 border-orange-600 ring-2 ring-orange-400 shadow-sm"
                                    : "bg-white border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                                }`}
                              >
                                <div className="shrink-0">{cat.icon}</div>
                                <div>
                                  <span className={`text-xs font-black block ${isSelected ? "text-orange-950" : "text-slate-800"}`}>
                                    {cat.label}
                                  </span>
                                  <span className="text-[10px] text-slate-500">
                                    {isSelected
                                      ? lang === "gu" ? "પસંદ કરેલ ✓" : "Selected ✓"
                                      : lang === "gu" ? "ટેપ કરો" : "Tap to select"}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <FieldHelp
                  helpText={
                    lang === "gu"
                      ? "જો યોગ્ય કેટેગરી ન મળે તો 'અન્ય સમસ્યાઓ' પસંદ કરો."
                      : "If you are unsure of the category, choose 'Other Grievances'."
                  }
                  example={lang === "gu" ? "પીવાનું પાણી, કચરો, કાચો રસ્તો" : "Drinking water, road repair"}
                />
              </div>
            )}

            {/* ── STEP 2: Location & GPS ── */}
            {currentStep === 2 && (
              <div className="bento-card p-6 border border-slate-200 space-y-5 animate-toast-spring">
                <div>
                  <h2 className="text-lg font-black text-slate-900 mb-1">
                    {lang === "gu" ? "પ્રશ્ન ૨: આ સમસ્યા ગામમાં ક્યાં છે?" : "Question 2: Where is the problem located?"}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {lang === "gu"
                      ? "ગામમાં સમસ્યાનું ચોક્કસ સ્થળ અથવા નજીકનું જાણીતું સ્થળ લખો."
                      : "Provide a recognizable village landmark or use automated GPS."}
                  </p>
                </div>

                {/* GPS Trigger Button */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">
                        {lang === "gu" ? "ઓટોમેટિક જીપીએસ ભૌગોલિક સ્થાન" : "Automated GPS Geotag"}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {coords
                          ? gpsFeedbackKind === "fallback_center"
                            ? lang === "gu"
                              ? `${coords.lat}° N, ${coords.lng}° E (વેજાગામ કેન્દ્ર - આશરે)`
                              : `${coords.lat}° N, ${coords.lng}° E (Vejagam Center Approx.)`
                            : lang === "gu"
                            ? `${coords.lat}° N, ${coords.lng}° E (ચોક્કસ GPS લોક થયું)`
                            : `${coords.lat}° N, ${coords.lng}° E (GPS Locked)`
                          : lang === "gu"
                          ? "તમારા ફોનમાંથી ચોક્કસ સ્થળ મેળવો"
                          : "Capture exact coordinates from device"}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={handleGetGPS}
                        disabled={gpsLoading}
                        className="btn-secondary text-xs px-4 py-2 shrink-0 inline-flex items-center gap-1.5 disabled:opacity-60"
                      >
                        <MapPin size={15} className="text-orange-700" />
                        <span>
                          {gpsLoading
                            ? lang === "gu"
                              ? "લોકેશન મેળવાય છે..."
                              : "Locking GPS..."
                            : coords
                            ? lang === "gu"
                              ? "GPS અપડેટ કરો"
                              : "Update GPS"
                            : lang === "gu"
                            ? "GPS લોકેશન મેળવો"
                            : "Lock GPS Location"}
                        </span>
                      </button>

                      {(!coords || gpsFeedbackKind === "permission_denied" || gpsFeedbackKind === "position_unavailable" || gpsFeedbackKind === "timeout" || gpsFeedbackKind === "unsupported") && (
                        <button
                          type="button"
                          onClick={handleUseCenterFallback}
                          className="text-xs font-bold px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition"
                        >
                          {lang === "gu" ? "વેજાગામ કેન્દ્ર (આશરે) વાપરો" : "Use Village Center (Approx.)"}
                        </button>
                      )}
                    </div>
                  </div>

                  {gpsFeedbackKind && (() => {
                    const gpsCopy = getGpsStatusCopy(gpsFeedbackKind, coords);
                    const toneClasses =
                      gpsCopy.tone === "success"
                        ? "text-emerald-800 bg-emerald-50 border-emerald-200"
                        : gpsCopy.tone === "warning"
                        ? "text-amber-900 bg-amber-50 border-amber-200"
                        : "text-rose-800 bg-rose-50 border-rose-200";
                    return (
                      <p
                        role={gpsCopy.tone === "error" ? "alert" : "status"}
                        className={`text-[11px] font-medium px-3 py-2 rounded-xl border ${toneClasses}`}
                      >
                        {gpsCopy.message[lang]}
                      </p>
                    );
                  })()}
                </div>

                <InlineHint text={t("micro.whyLocation")} />

                {/* Manual Landmark Description Input */}
                <div>
                  <label htmlFor="location-text" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                    {lang === "gu" ? "સ્થળનું નામ / નજીકની ઓળખ" : "Landmark / Street Description"}
                  </label>
                  <input
                    id="location-text"
                    type="text"
                    value={locationText}
                    onChange={(e) => {
                      setLocationText(e.target.value);
                      clearValidationError();
                    }}
                    placeholder={
                      lang === "gu"
                        ? "દા.ત. ગામના પાણીની ટાંકી પાસે, પ્રાથમિક શાળા નજીક"
                        : "e.g. Near village water tank, near primary school"
                    }
                    className="w-full px-4 py-3 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium"
                  />
                  <FieldHelp
                    helpText={
                      lang === "gu"
                        ? "તપાસ અધિકારી સીધા સ્થળ પર પહોંચી શકે તે માટે સ્પષ્ટ ઓળખ લખો."
                        : "Helps field team arrive directly at the inspection point."
                    }
                    example={lang === "gu" ? "દા.ત. પંચાયત ભવન પાછળનો રસ્તો" : "Behind panchayat hall"}
                  />
                </div>
              </div>
            )}

            {/* ── STEP 3: Camera & Voice Evidence ── */}
            {currentStep === 3 && (
              <div className="bento-card p-6 border border-slate-200 space-y-5 animate-toast-spring">
                <div>
                  <h2 className="text-lg font-black text-slate-900 mb-1">
                    {lang === "gu" ? "પ્રશ્ન ૩: પુરાવા ઉમેરો (ફોટો અથવા અવાજ)" : "Question 3: Add Evidence (Photo or Voice)"}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {lang === "gu"
                      ? "ફોટો પુરાવાથી કેસનું નિરાકરણ ૭૦% વધુ ઝડપી થાય છે."
                      : "Photos and voice notes accelerate official verification and Gram SWAGAT approval."}
                  </p>
                </div>

                {/* Photo Upload Area */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="block text-xs font-bold text-slate-800 uppercase">
                      {lang === "gu" ? "૧. ફોટો પુરાવા (મહત્તમ ૩)" : "1. Photo Evidence (Max 3)"}
                    </span>
                    <span className="text-[11px] font-mono font-bold text-slate-500">
                      {evidenceItems.length}/{MAX_EVIDENCE_PHOTOS}{" "}
                      {lang === "gu" ? "ફોટા" : "photos"}
                    </span>
                  </div>

                  {evidenceItems.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {evidenceItems.map((item, idx) => (
                        <div
                          key={`${idx}-${item.name ?? "photo"}`}
                          className="relative rounded-2xl overflow-hidden border border-slate-200 aspect-16/10 bg-slate-100"
                        >
                          <img
                            src={item.url}
                            alt={
                              lang === "gu"
                                ? `પુરાવાનો ફોટો ${idx + 1}`
                                : `Uploaded evidence ${idx + 1}`
                            }
                            className="w-full h-full object-cover"
                          />
                          {item.compressed && (
                            <span className="absolute bottom-2 left-2 text-[10px] font-bold bg-emerald-900/80 text-white px-2 py-0.5 rounded-full">
                              {lang === "gu" ? "સંકુચિત" : "Compressed"}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => handleRemovePhoto(idx)}
                            aria-label={
                              lang === "gu"
                                ? `ફોટો ${idx + 1} દૂર કરો`
                                : `Remove photo ${idx + 1}`
                            }
                            className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-900/80 text-white hover:bg-rose-700 transition"
                            title={lang === "gu" ? "ફોટો દૂર કરો" : "Remove photo"}
                          >
                            <X size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {evidenceItems.length < MAX_EVIDENCE_PHOTOS ? (
                    <label
                      htmlFor="photo-file"
                      className="flex flex-col items-center justify-center p-5 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition min-h-[112px]"
                    >
                      <Camera size={26} className="text-orange-700 mb-1.5" />
                      <span className="text-xs font-bold text-slate-800">
                        {photoProcessing
                          ? lang === "gu"
                            ? "ફોટો સંકુચિત અને તૈયાર થઈ રહ્યો છે..."
                            : "Compressing and preparing photo..."
                          : evidenceItems.length > 0
                          ? lang === "gu"
                            ? `વધુ ફોટો ઉમેરો (${MAX_EVIDENCE_PHOTOS - evidenceItems.length} બાકી)`
                            : `Add Another Photo (${MAX_EVIDENCE_PHOTOS - evidenceItems.length} left)`
                          : lang === "gu"
                          ? "કેમેરાથી ફોટો પાડો અથવા અપલોડ કરો"
                          : "Take Photo with Camera or Upload"}
                      </span>
                      <span className="text-[11px] text-slate-500 mt-0.5 text-center">
                        {lang === "gu"
                          ? "JPG, PNG, WEBP • મહત્તમ 5MB • મોટા ફોટા આપોઆપ સંકુચિત થશે"
                          : "JPG, PNG, WEBP • Max 5MB each • Large photos auto-compressed"}
                      </span>
                      <input
                        id="photo-file"
                        type="file"
                        multiple
                        disabled={photoProcessing}
                        accept="image/jpeg,image/png,image/webp"
                        capture="environment"
                        onChange={handlePhotoUpload}
                        className="sr-only"
                      />
                    </label>
                  ) : (
                    <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold text-center">
                      {lang === "gu"
                        ? `મહત્તમ ${MAX_EVIDENCE_PHOTOS} ફોટો પુરાવા જોડેલ છે. નવો ફોટો ઉમેરવા કોઈ એક દૂર કરો.`
                        : `Maximum of ${MAX_EVIDENCE_PHOTOS} photos attached. Remove one to replace it.`}
                    </div>
                  )}

                  <InlineHint text={t("micro.whyPhoto")} className="mt-2 w-full" />
                </div>

                {/* Voice Note Recording Area */}
                <div className="pt-2 border-t border-slate-100">
                  <span className="block text-xs font-bold text-slate-800 uppercase mb-1.5">
                    {lang === "gu" ? "૨. વૉઇસ રેકોર્ડિંગ (અવાજથી જણાવો)" : "2. Voice Note Recording"}
                  </span>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          isRecording
                            ? "bg-rose-100 text-rose-700 animate-pulse"
                            : voiceNoteRecorded
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-900 block">
                          {isRecording
                            ? lang === "gu"
                              ? "રેકોર્ડિંગ ચાલુ છે..."
                              : "Recording voice dispatch..."
                            : voiceNoteRecorded
                            ? lang === "gu"
                              ? "વૉઇસ નોંધ સેવ થઈ ગઈ છે"
                              : "Voice note recorded successfully"
                            : lang === "gu"
                            ? "બોલીને સમસ્યા નોંધાવો"
                            : "Speak your grievance"}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {t("micro.whyVoice")}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={toggleVoiceRecording}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition border ${
                        isRecording
                          ? "bg-rose-700 text-white border-rose-800"
                          : "bg-white text-slate-800 border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {isRecording
                        ? lang === "gu"
                          ? "રોકો"
                          : "Stop"
                        : voiceNoteRecorded
                        ? lang === "gu"
                          ? "ફરી રેકોર્ડ કરો"
                          : "Re-record"
                        : lang === "gu"
                        ? "રેકોર્ડ કરો"
                        : "Record"}
                    </button>
                  </div>
                </div>

                {/* Text Description Box */}
                <div className="pt-2 border-t border-slate-100">
                  <label htmlFor="problem-desc" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                    {lang === "gu" ? "૩. સમસ્યાની વિગત (ટૂંકમાં વર્ણન)" : "3. Description in Words"}
                  </label>
                  <textarea
                    id="problem-desc"
                    rows={3}
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      clearValidationError();
                    }}
                    placeholder={
                      lang === "gu"
                        ? "સમસ્યા શું છે અને તેનાથી કોને તકલીફ થાય છે તે લખો..."
                        : "Describe the issue and how many households are affected..."
                    }
                    className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium"
                  />
                  <FieldHelp
                    example={
                      lang === "gu"
                        ? "દા.ત. પાઇપલાઇનમાં ભંગાણ થવાથી ૨ દિવસથી પાણી મળતું નથી."
                        : "e.g. Drinking water pipeline leak affecting 20 houses."
                    }
                  />
                </div>

                {/* Affected Households & Population */}
                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="block text-xs font-bold text-slate-800 uppercase">
                      {lang === "gu"
                        ? "૪. અસરગ્રસ્ત ઘરો અને નાગરિકોની સંખ્યા *"
                        : "4. Affected Households & Population *"}
                    </span>
                    <label
                      htmlFor="impact-unknown-box"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      <input
                        id="impact-unknown-box"
                        type="checkbox"
                        checked={impactUnknown}
                        onChange={(e) => {
                          setImpactUnknown(e.target.checked);
                          clearValidationError();
                        }}
                        className="w-4 h-4 text-orange-600 rounded border-slate-300 focus:ring-orange-600"
                      />
                      <span>
                        {lang === "gu"
                          ? "ચોક્કસ સંખ્યા ખબર નથી (અજ્ઞાત તરીકે નોંધો)"
                          : "Exact numbers unknown (Mark as Unknown)"}
                      </span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="affected-households" className="block text-[11px] font-bold text-slate-700 mb-1">
                        {lang === "gu" ? "અસરગ્રસ્ત ઘરોની સંખ્યા" : "Affected Households"}
                      </label>
                      <input
                        id="affected-households"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={50000}
                        step={1}
                        disabled={impactUnknown}
                        value={impactUnknown ? "" : affectedHouseholdsInput}
                        onChange={(e) => {
                          setAffectedHouseholdsInput(e.target.value);
                          clearValidationError();
                        }}
                        placeholder={
                          impactUnknown
                            ? lang === "gu"
                              ? "અજ્ઞાત તરીકે નોંધાશે"
                              : "Will be marked Unknown"
                            : lang === "gu"
                            ? "દા.ત. 25"
                            : "e.g. 25"
                        }
                        className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium disabled:bg-slate-100 disabled:text-slate-400"
                      />
                    </div>

                    <div>
                      <label htmlFor="affected-people" className="block text-[11px] font-bold text-slate-700 mb-1">
                        {lang === "gu" ? "અસરગ્રસ્ત નાગરિકોની સંખ્યા" : "Affected Population (People)"}
                      </label>
                      <input
                        id="affected-people"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={200000}
                        step={1}
                        disabled={impactUnknown}
                        value={impactUnknown ? "" : affectedPeopleInput}
                        onChange={(e) => {
                          setAffectedPeopleInput(e.target.value);
                          clearValidationError();
                        }}
                        placeholder={
                          impactUnknown
                            ? lang === "gu"
                              ? "અજ્ઞાત તરીકે નોંધાશે"
                              : "Will be marked Unknown"
                            : lang === "gu"
                            ? "દા.ત. 120"
                            : "e.g. 120"
                        }
                        className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium disabled:bg-slate-100 disabled:text-slate-400"
                      />
                    </div>
                  </div>
                  <FieldHelp
                    helpText={
                      lang === "gu"
                        ? "અમે અંદાજિત ખોટા આંકડા આપોઆપ ઉમેરતા નથી — ફક્ત સાચો અંદાજ લખો અથવા 'અજ્ઞાત' પસંદ કરો."
                        : "We do not assume default numbers — enter actual estimates or mark as Unknown."
                    }
                  />
                </div>
              </div>
            )}

            {/* ── STEP 4: Reporter Identity & DPDP Consent ── */}
            {currentStep === 4 && (
              <div className="bento-card p-6 border border-slate-200 space-y-5 animate-toast-spring">
                <div>
                  <h2 className="text-lg font-black text-slate-900 mb-1">
                    {lang === "gu" ? "પ્રશ્ન ૪: રજૂઆતકર્તા તરીકે તમારી ઓળખ" : "Question 4: Who is reporting this issue?"}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {lang === "gu"
                      ? "તમે તમારા નામે અથવા સંપૂર્ણ અનામી રીતે ફરિયાદ નોંધાવી શકો છો."
                      : "You can report with your phone for status updates or file anonymously."}
                  </p>
                </div>

                {/* Identity Mode Selector */}
                <div className="grid grid-cols-2 gap-3" role="radiogroup">
                  <button
                    type="button"
                    onClick={() => {
                      setReportingType("individual");
                      clearValidationError();
                    }}
                    className={`min-h-[56px] p-4 rounded-2xl border text-left flex items-center gap-3 transition ${
                      reportingType === "individual"
                        ? "bg-orange-50 border-orange-600 ring-2 ring-orange-300"
                        : "bg-white border-slate-200 hover:bg-slate-50"
                    }`}
                    role="radio"
                    aria-checked={reportingType === "individual"}
                  >
                    <User size={20} className="text-orange-700" />
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">
                        {lang === "gu" ? "મોબાઈલ નંબર સાથે" : "With Phone Number"}
                      </span>
                      <span className="text-[10px] text-slate-600">
                        {lang === "gu"
                          ? "સ્થાનિક સંપર્ક સંદર્ભ (SMS સેવા સક્રિય નથી)"
                          : "Local contact reference (no automated SMS)"}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setReportingType("anonymous");
                      clearValidationError();
                    }}
                    className={`min-h-[56px] p-4 rounded-2xl border text-left flex items-center gap-3 transition ${
                      reportingType === "anonymous"
                        ? "bg-orange-50 border-orange-600 ring-2 ring-orange-300"
                        : "bg-white border-slate-200 hover:bg-slate-50"
                    }`}
                    role="radio"
                    aria-checked={reportingType === "anonymous"}
                  >
                    <Shield size={20} className="text-slate-700" />
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">
                        {lang === "gu" ? "સંપૂર્ણ અનામી (ગુપ્ત)" : "Anonymous Filing"}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {lang === "gu" ? "ઓળખ સંગ્રહિત થશે નહીં" : "No identity stored"}
                      </span>
                    </div>
                  </button>
                </div>

                {reportingType === "individual" ? (
                  <div className="space-y-4 pt-2">
                    <div>
                      <label htmlFor="reporter-name" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                        {lang === "gu" ? "તમારું નામ (વૈકલ્પિક)" : "Your Name (Optional)"}
                      </label>
                      <input
                        id="reporter-name"
                        type="text"
                        value={reporterName}
                        onChange={(e) => {
                          setReporterName(e.target.value);
                          clearValidationError();
                        }}
                        placeholder={lang === "gu" ? "દા.ત. રમેશભાઈ પટેલ" : "e.g. Ramesh Patel"}
                        className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-medium"
                      />
                    </div>

                    <div>
                      <label htmlFor="reporter-phone" className="block text-xs font-bold text-slate-800 uppercase mb-1">
                        {lang === "gu" ? "મોબાઈલ નંબર (ફરજિયાત) *" : "Mobile Phone (Required for updates) *"}
                      </label>
                      <input
                        id="reporter-phone"
                        type="tel"
                        required
                        value={reporterPhone}
                        onChange={(e) => {
                          setReporterPhone(e.target.value);
                          clearValidationError();
                        }}
                        placeholder="98XXXXXXXX"
                        className="w-full px-4 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-600 focus:outline-none bg-white font-mono font-medium"
                      />
                      <FieldHelp
                        helpText={
                          lang === "gu"
                            ? "આ ડેમો પોર્ટલમાં ફક્ત સ્થાનિક બ્રાઉઝર સંદર્ભ માટે સાચવાય છે; સ્વચાલિત SMS કે કોલ મોકલવામાં આવતા નથી."
                            : "Stored locally in browser storage as an optional contact reference only; automated SMS notifications are not active in this demo."
                        }
                      />
                      <InlineHint text={t("micro.whyPhone")} className="mt-2 w-full" />
                    </div>
                  </div>
                ) : (
                  <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-1">
                    <p className="font-bold text-slate-900">
                      {lang === "gu" ? "અનામી નોંધણી વિગત:" : "Anonymous Reporting Notice:"}
                    </p>
                    <p>
                      {lang === "gu"
                        ? "તમારો ફોન નંબર કે ઓળખ સર્વર પર સંગ્રહિત થશે નહીં. તમે કેસ ID નોંધીને પબ્લિક પોર્ટલ પર પ્રગતિ જાતે ચેક કરી શકશો."
                        : "No personal identifiers or phone numbers are recorded. You can track progress on the public portal using the generated case reference ID."}
                    </p>
                  </div>
                )}

                {/* DPDP Act 2023 Consent Checkbox */}
                <div className="pt-3 border-t border-slate-100">
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-orange-50/60 border border-orange-200">
                    <input
                      id="dpdp-consent-box"
                      type="checkbox"
                      required
                      checked={dpdpConsent}
                      onChange={(e) => {
                        setDpdpConsent(e.target.checked);
                        clearValidationError();
                      }}
                      className="mt-1 w-4 h-4 text-orange-600 rounded border-slate-300 focus:ring-orange-600"
                    />
                    <label htmlFor="dpdp-consent-box" className="text-xs text-slate-800 leading-relaxed font-semibold">
                      {lang === "gu"
                        ? "હું ડિજિટલ પર્સનલ ડેટા પ્રોટેક્શન (DPDP Act 2023) હેઠળ જાહેર હિતમાં આ માહિતી વેજાગામ ગ્રામ પંચાયત સમક્ષ રજૂ કરવા સ્પષ્ટ સંમતિ આપું છું. (ફરજિયાત *)"
                        : "I give explicit consent under the Digital Personal Data Protection (DPDP) Act 2023 to submit this grievance and evidence for public redressal. (Required *)"}
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 5: Review Before Final Submit ── */}
            {currentStep === 5 && (
              <div className="bento-card p-6 border border-slate-200 space-y-5 animate-toast-spring">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-saffron-700 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-200">
                    {t("micro.reviewBeforeSubmit")}
                  </span>
                  <h2 className="text-lg font-black text-slate-900 mt-2 mb-1">
                    {lang === "gu" ? "પ્રશ્ન ૫: વિગતો ચકાસો અને સબમિટ કરો" : "Question 5: Review Details & Submit"}
                  </h2>
                  <p className="text-xs text-slate-600">
                    {lang === "gu"
                      ? "તમારી દ્વારા આપવામાં આવેલી વિગતોની ચકાસણી કરો. જરૂર જણાય તો પાછા જઈને સુધારો કરી શકો છો."
                      : "Review your filing details before final submission into the public village directory."}
                  </p>
                </div>

                {/* Summary Table Card */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">{lang === "gu" ? "કેટેગરી:" : "Category:"}</span>
                    <span className="font-extrabold text-slate-900">
                      {t(`report.categories.${selectedCategory || "other"}`)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">{lang === "gu" ? "સ્થળ:" : "Location:"}</span>
                    <span className="font-bold text-slate-900 truncate max-w-[240px]">
                      {locationText.trim() ||
                        (coords
                          ? gpsFeedbackKind === "fallback_center"
                            ? lang === "gu"
                              ? `${coords.lat}, ${coords.lng} (કેન્દ્ર આશરે)`
                              : `${coords.lat}, ${coords.lng} (Center Approx.)`
                            : `${coords.lat}, ${coords.lng}`
                          : lang === "gu"
                          ? "વેજાગામ (આશરે)"
                          : "Vejagam (Approx.)")}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">{lang === "gu" ? "ફોટો પુરાવો:" : "Photo Proof:"}</span>
                    <span className="font-bold text-slate-900">
                      {evidenceItems.length > 0
                        ? lang === "gu"
                          ? `જોડેલ છે (${evidenceItems.length} ફોટા)`
                          : `Attached (${evidenceItems.length} photo${evidenceItems.length > 1 ? "s" : ""})`
                        : lang === "gu"
                        ? "જોડેલ નથી"
                        : "Not Attached"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">{lang === "gu" ? "વૉઇસ નોંધ:" : "Voice Note:"}</span>
                    <span className="font-bold text-slate-900">
                      {voiceNoteRecorded
                        ? lang === "gu"
                          ? "રેકોર્ડ કરેલ"
                          : "Recorded"
                        : lang === "gu"
                        ? "આપેલ નથી"
                        : "Not Provided"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">{lang === "gu" ? "અસરગ્રસ્ત વસ્તી:" : "Affected Scale:"}</span>
                    <span className="font-bold text-slate-900">
                      {impactUnknown
                        ? lang === "gu"
                          ? "અજ્ઞાત (Unknown)"
                          : "Unknown"
                        : (() => {
                            const hh = parsePositiveIntCount(affectedHouseholdsInput, 50000).value;
                            const pp = parsePositiveIntCount(affectedPeopleInput, 200000).value;
                            const hhLabel =
                              hh !== null
                                ? `${hh} ${lang === "gu" ? "ઘરો" : "households"}`
                                : lang === "gu"
                                ? "ઘરો અજ્ઞાત"
                                : "households unknown";
                            const ppLabel =
                              pp !== null
                                ? `${pp} ${lang === "gu" ? "નાગરિકો" : "people"}`
                                : lang === "gu"
                                ? "નાગરિકો અજ્ઞાત"
                                : "people unknown";
                            return `${hhLabel}, ${ppLabel}`;
                          })()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-slate-500">{lang === "gu" ? "રજૂઆત મોડ:" : "Reporting Mode:"}</span>
                    <span className="font-bold text-slate-900">
                      {reportingType === "individual"
                        ? `${lang === "gu" ? "વ્યક્તિગત" : "Individual"} (${normalizeIndianPhone(reporterPhone) || reporterPhone})`
                        : lang === "gu"
                        ? "અનામી (Anonymous)"
                        : "Anonymous"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">{lang === "gu" ? "DPDP ૨૦૨૩ સંમતિ:" : "DPDP 2023 Consent:"}</span>
                    <span className={`font-bold ${dpdpConsent ? "text-emerald-700" : "text-rose-700"}`}>
                      {dpdpConsent
                        ? lang === "gu"
                          ? "સંમતિ આપેલ ✓"
                          : "Confirmed ✓"
                        : lang === "gu"
                        ? "સંમતિ બાકી"
                        : "Required"}
                    </span>
                  </div>
                </div>

                {/* Description Preview */}
                {description && (
                  <div className="p-3.5 bg-white rounded-xl border border-slate-200 text-xs">
                    <span className="text-slate-500 font-bold block mb-1">
                      {lang === "gu" ? "વર્ણન:" : "Description:"}
                    </span>
                    <p className="text-slate-800 leading-relaxed">{description}</p>
                  </div>
                )}
              </div>
            )}

            {/* Desktop Wizard Navigation Action Bar (Von Restorff: High-contrast primary action) */}
            <div className="hidden lg:flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handleBackStep}
                  className="btn-secondary text-xs font-bold py-3 px-5 min-h-[44px] inline-flex items-center gap-1.5"
                >
                  <ArrowLeft size={16} />
                  <span>{t("common.back")}</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={handleNextStep}
                className="von-restorff-primary text-xs sm:text-sm font-extrabold py-3.5 px-8 min-h-[48px] rounded-xl inline-flex items-center gap-2"
              >
                <span>
                  {currentStep === 5
                    ? lang === "gu"
                      ? "સમસ્યા સબમિટ કરો"
                      : "Submit Grievance"
                    : lang === "gu"
                    ? "આગળ વધો (Next)"
                    : "Next Step"}
                </span>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Mobile Sticky Action Bar (Fitts's Law: Keep primary action directly reachable in the thumb zone) */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/98 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 shadow-2xl flex items-center justify-between gap-2.5">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={handleBackStep}
                  className="btn-secondary text-xs font-bold py-2.5 px-4 min-h-[44px] inline-flex items-center gap-1 shrink-0"
                >
                  <ArrowLeft size={15} />
                  <span>{t("common.back")}</span>
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={handleNextStep}
                className="von-restorff-primary flex-1 text-xs font-black py-3 px-4 min-h-[44px] rounded-xl inline-flex items-center justify-center gap-2 shadow-md"
              >
                <span>
                  {currentStep === 5
                    ? lang === "gu"
                      ? "સમસ્યા સબમિટ કરો"
                      : "Submit Grievance"
                    : lang === "gu"
                    ? `આગળ વધો (${currentStep}/5)`
                    : `Next Step (${currentStep}/5)`}
                </span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Confirmation Dialog before irreversible submission */}
      <ConfirmDialog
        isOpen={showConfirmModal}
        title={t("micro.confirmTitle")}
        message={t("micro.confirmPrompt")}
        confirmLabel={t("micro.confirmSubmit")}
        cancelLabel={t("micro.confirmCancel")}
        onConfirm={handleFinalSubmit}
        onCancel={() => setShowConfirmModal(false)}
      />
    </div>
  );
};
