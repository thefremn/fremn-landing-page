"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

import { StepsForm } from "@/components/steps-form";
import { FillBlank } from "./fill-blank";

const PHONE_REGEX = /^\+?[\d\s-]{7,20}$/;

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
  description?: string;
  before: string;
  after: string;
  placeholder: string;
  maxLength: number;
  required: boolean;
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
    validate: (v) => (v.clinic.trim() ? null : "Enter your clinic name."),
  },
  {
    id: "city",
    label: "City",
    title: "Where is it?",
    description: "Optional",
    before: "We are in ",
    after: "",
    placeholder: "your city",
    maxLength: 60,
    required: false,
  },
  {
    id: "phone",
    label: "Phone",
    title: "Clinic phone",
    description: "Shown for emergency handoffs.",
    before: "Our number is ",
    after: "",
    placeholder: "+91 ...",
    maxLength: 20,
    required: false,
    validate: (v) => {
      const trimmed = v.phone.trim();
      if (!trimmed) return null;
      return PHONE_REGEX.test(trimmed)
        ? null
        : "That doesn't look like a phone number.";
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
    return STEPS.map((step) => {
      const validate = step.validate;

      return {
        id: step.id,
        label: step.label,
        title: step.title,
        description: step.description,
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
    if (values.phone.trim()) params.set("phone", values.phone.trim());

    router.push(`/demo/view?${params.toString()}`);
  }, [values, router]);

  return (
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
  );
}
