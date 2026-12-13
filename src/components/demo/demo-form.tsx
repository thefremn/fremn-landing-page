"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

import { StepsForm } from "@/components/steps-form";
import { FillBlank } from "./fill-blank";

/** Indian mobile: exactly 10 digits, starting with 6, 7, 8 or 9. */
const MOBILE_REGEX = /^[6-9]\d{9}$/;
const MOBILE_LENGTH = 10;

/**
 * Keep digits only and cap at 10. A "+91" typed or pasted in front is kept
 * as a visible prefix (it doesn't count toward the 10 digits); a pasted
 * "91…" (12 digits) or "0…" (11 digits) prefix is dropped.
 */
function sanitizeMobile(raw: string): string {
  const text = raw.trimStart();
  if (text.startsWith("+")) {
    const d = text.slice(1).replace(/\D/g, "");
    if (d.length <= 2 && "91".startsWith(d)) return `+${d}`; // "+", "+9", "+91" mid-typing
    if (d.startsWith("91")) {
      const rest = d.slice(2, 2 + MOBILE_LENGTH);
      return rest ? `+91 ${rest}` : "+91";
    }
    return d.slice(0, MOBILE_LENGTH);
  }
  let digits = text.replace(/\D/g, "");
  if (digits.length > MOBILE_LENGTH) {
    if (digits.startsWith("91") && digits.length >= 12) digits = digits.slice(2);
    else if (digits.startsWith("0")) digits = digits.slice(1);
  }
  return digits.slice(0, MOBILE_LENGTH);
}

/** The 10 national digits from the field value (ignoring a "+91" prefix). */
function mobileDigits(value: string): string {
  return (value.startsWith("+91") ? value.slice(3) : value).replace(/\D/g, "");
}

type StepValues = {
  doctor: string;
  clinic: string;
  city: string;
  phone: string;
};

type StepConfig = {
  id: keyof StepValues;
  label: string;
  title: string;
  before: string;
  after: string;
  placeholder: string;
  maxLength: number;
  required: boolean;
  numeric?: boolean;
  autoComplete?: string;
  validate?: (values: StepValues) => string | null;
};

const STEPS: StepConfig[] = [
  {
    id: "doctor",
    label: "Doctor",
    title: "Who is the doctor?*",
    before: "My name is Dr.",
    after: "",
    placeholder: "your name",
    maxLength: 60,
    required: true,
    autoComplete: "name",
    validate: (v) =>
      v.doctor.trim()
        ? null
        : "Enter your name so we can personalize the demo.",
  },
  {
    id: "clinic",
    label: "Clinic",
    title: "Which clinic?*",
    before: "I run",
    after: "",
    placeholder: "your clinic",
    maxLength: 80,
    required: true,
    autoComplete: "organization",
    validate: (v) => (v.clinic.trim() ? null : "Enter your clinic name."),
  },
  {
    id: "city",
    label: "City",
    title: "Where is it?*",
    before: "We are in ",
    after: "",
    placeholder: "your city",
    maxLength: 60,
    required: true,
    autoComplete: "address-level2",
    validate: (v) => (v.city.trim() ? null : "Enter your clinic's city."),
  },
  {
    id: "phone",
    label: "Phone",
    title: "Clinic mobile number*",
    before: "Our number is +91 ",
    after: "",
    placeholder: "10-digit mobile",
    // Generous so pasted "+91-98765-43210" isn't cut short; sanitizeMobile enforces 10 digits.
    maxLength: 20,
    required: true,
    numeric: true,
    validate: (v) => {
      const digits = mobileDigits(v.phone);
      if (!digits) return "Enter your clinic mobile number.";
      if (digits.length !== MOBILE_LENGTH)
        return `Mobile number must be exactly ${MOBILE_LENGTH} digits (you entered ${digits.length}).`;
      return MOBILE_REGEX.test(digits)
        ? null
        : "Indian mobile numbers start with 6, 7, 8 or 9.";
    },
  },
];

export function DemoForm() {
  const router = useRouter();
  const [values, setValues] = useState<StepValues>({
    doctor: "",
    clinic: "",
    city: "",
    phone: "",
  });

  const setField = (id: keyof StepValues, value: string) =>
    setValues((prev) => ({ ...prev, [id]: value }));

  const buildSteps = useCallback(() => {
    return STEPS.map((step, i) => {
      const validate = step.validate;

      return {
        id: step.id,
        label: step.label,
        title: step.title,
        content: (
          <p className="font-sans text-xl leading-[2] text-[#111827] break-words sm:text-2xl md:text-3xl">
            {/* "before" text is hidden on phones and shown from sm up */}
            <span className="hidden sm:inline">{step.before}</span>
            <FillBlank
              key={step.id}
              label={step.label}
              value={values[step.id]}
              onChange={(v) => setField(step.id, v)}
              placeholder={step.placeholder}
              maxLength={step.maxLength}
              enterKeyHint={i === STEPS.length - 1 ? "go" : "next"}
              {...(step.numeric
                ? {
                    type: "tel" as const,
                    inputMode: "numeric" as const,
                    autoComplete: "tel-national",
                    sanitize: sanitizeMobile,
                  }
                : {
                    autoComplete: step.autoComplete,
                    autoCapitalize: "words",
                  })}
              autoFocusField
            />
            {step.after}
          </p>
        ),
        validate: validate ? () => validate(values) : undefined,
      };
    });
  }, [values]);

  const steps = buildSteps();

  const handleSubmit = useCallback(() => {
    const params = new URLSearchParams();
    if (values.doctor.trim()) params.set("doctor", values.doctor.trim());
    if (values.clinic.trim()) params.set("clinic", values.clinic.trim());
    if (values.city.trim()) params.set("city", values.city.trim());
    const mobile = mobileDigits(values.phone);
    if (MOBILE_REGEX.test(mobile)) params.set("phone", `+91${mobile}`);
    // Clicking "Build my demo" confirms consent to store the demo data.
    params.set("consent", "1");

    router.push(`/demo/view?${params.toString()}`);
  }, [values, router]);

  return (
    <>
      <p className="mb-4 sm:mb-6 text-[12px] text-[#6b7280] leading-relaxed">
        By building the demo, you confirm that your clinic details (doctor name,
        clinic name, city, and phone number) may be stored to prepare your demo.
      </p>
      <StepsForm
        steps={steps}
        onSubmit={handleSubmit}
        submitLabels={{
          idle: "Build my demo",
          pending: "Building",
          success: "Ready",
        }}
        done={
          <p className="font-sans text-[#111827] leading-relaxed">
            Opening your personalized demo…
          </p>
        }
      />
    </>
  );
}
