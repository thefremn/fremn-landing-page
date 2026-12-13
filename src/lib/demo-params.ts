export type RawDemoParams = {
  doctor?: string | string[] | undefined;
  clinic?: string | string[] | undefined;
  city?: string | string[] | undefined;
  phone?: string | string[] | undefined;
};

type ParsedDemoParams = {
  doctor: string;
  clinic: string;
  city: string;
  phone: string;
  query: string;
};

const MAX_DOCTOR = 60;
const MAX_CLINIC = 80;
const MAX_CITY = 60;

const DOCTOR_FALLBACK = "Dr. Your Name";
const CLINIC_FALLBACK = "Your Clinic";

/** Remove control characters, collapse whitespace, and trim. */
function clean(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function firstElement(raw: string | string[] | undefined): string {
  if (raw === undefined) return "";
  if (Array.isArray(raw)) return raw[0] ?? "";
  return raw;
}

function withDrPrefix(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return DOCTOR_FALLBACK;
  // Strip a leading "Dr" or "Dr." only as a whole word so "Drake Smith" stays intact.
  const stripped = trimmed.replace(/^dr\.?(\s+|$)/i, "").trim();
  return stripped ? `Dr. ${stripped}` : DOCTOR_FALLBACK;
}

/**
 * Normalize an Indian mobile number to "+91 XXXXX XXXXX".
 * Accepts an optional +91 / 91 / 0 prefix; anything that isn't exactly
 * 10 digits starting with 6-9 is rejected (returns "").
 */
export function normalizeIndianMobile(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (!/^[6-9]\d{9}$/.test(digits)) return "";
  return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
}

export function parseDemoParams(raw: RawDemoParams): ParsedDemoParams {
  const doctor = withDrPrefix(
    clean(firstElement(raw.doctor)).slice(0, MAX_DOCTOR) || DOCTOR_FALLBACK,
  );
  const clinic =
    clean(firstElement(raw.clinic)).slice(0, MAX_CLINIC) || CLINIC_FALLBACK;
  const city = clean(firstElement(raw.city)).slice(0, MAX_CITY);
  const phone = normalizeIndianMobile(firstElement(raw.phone));

  const params = new URLSearchParams();
  params.set("doctor", doctor);
  params.set("clinic", clinic);
  if (city) params.set("city", city);
  if (phone) params.set("phone", phone);

  return { doctor, clinic, city, phone, query: params.toString() };
}
