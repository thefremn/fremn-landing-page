"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { MultiStepLoader } from "@/components/ui/multi-step-loader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { CardDescription } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";

const MAX_DOCTOR = 60;
const MAX_CLINIC = 80;
const MAX_CITY = 60;

type FormValues = {
  doctor: string;
  clinic: string;
  city: string;
  phone: string;
};

function ensureDrPrefix(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return trimmed;
  const stripped = trimmed.replace(/^dr\.?\s*/i, "");
  return `Dr. ${stripped}`;
}

export type DemoFormProps = {};

export function DemoForm() {
  const router = useRouter();
  const [values, setValues] = useState<FormValues>({
    doctor: "",
    clinic: "",
    city: "",
    phone: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const setField = (k: keyof FormValues, v: string) =>
    setValues((prev) => ({ ...prev, [k]: v }));

  const loadingStates = [
    { text: "Personalizing your clinic" },
    { text: "Setting up WhatsApp simulator" },
    { text: "Generating dashboard" },
    { text: "Preparing conversation scripts" },
    { text: "Ready!" },
  ];

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);

      const doctor = values.doctor.trim();
      const clinic = values.clinic.trim();
      const city = values.city.trim();

      if (!doctor || !clinic) {
        setError("Please enter both doctor name and clinic name.");
        return;
      }
      if (doctor.length > MAX_DOCTOR) {
        setError(`Doctor name must be ${MAX_DOCTOR} characters or fewer.`);
        return;
      }
      if (clinic.length > MAX_CLINIC) {
        setError(`Clinic name must be ${MAX_CLINIC} characters or fewer.`);
        return;
      }
      if (city.length > MAX_CITY) {
        setError(`City must be ${MAX_CITY} characters or fewer.`);
        return;
      }

      setLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 3000));

      const params = new URLSearchParams();
      params.set("doctor", ensureDrPrefix(doctor));
      params.set("clinic", clinic);
      if (city) params.set("city", city);
      if (values.phone.trim()) params.set("phone", values.phone.trim());

      router.push(`/demo/view?${params.toString()}`);
    },
    [values, router],
  );

  return (
    <section className="overflow-x-hidden bg-[#f9fafb] border-t border-[#e5e7eb] py-4 sm:py-8 lg:py-16">
      <div className="max-w-sm sm:max-w-lg lg:max-w-3xl mx-auto px-3 sm:px-4 lg:px-6">
        <div className="text-center mb-6 sm:mb-10 lg:mb-12">
          <h2 className="font-sans font-bold text-xl sm:text-2xl lg:text-3xl text-[#111827] mb-3 sm:mb-4">
            Personalized Demo
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#6b7280] leading-relaxed">
            Enter a doctor's name and clinic name, and we'll generate a live,
            personalized demo of FREMN for that clinic.
          </p>
        </div>

        <Card className="w-full">
          {loading ? (
            <div className="py-8 sm:py-16 flex flex-col items-center justify-center">
              <MultiStepLoader
                loadingStates={loadingStates}
                loading={loading}
                duration={800}
                loop={false}
              />
            </div>
          ) : (
            <>
              <CardHeader>
                <CardTitle className="text-base sm:text-lg lg:text-xl">Tell us about your clinic</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  We'll use these to personalize every conversation and number in
                  the demo.
                </CardDescription>
              </CardHeader>
              <CardContent className="py-0">
                <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                  {error && (
                    <div
                      role="alert"
                      className="rounded-lg border border-destructive/20 bg-destructive/10 p-3 sm:p-4 text-destructive text-xs sm:text-sm"
                    >
                      {error}
                    </div>
                  )}
                  <div className="space-y-1.5 sm:space-y-2">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xs sm:hidden font-medium text-[#111827]">Dr.</span>
                      <Label htmlFor="doctor" className="hidden sm:block text-xs sm:text-sm font-medium">
                        Doctor name
                      </Label>
                    </div>
                    <Input
                      id="doctor"
                      placeholder="e.g. Mehta"
                      value={values.doctor}
                      onChange={(e) => setField("doctor", e.target.value)}
                      maxLength={MAX_DOCTOR}
                      required
                      className="text-xs sm:text-base"
                    />
                    <span className="text-[10px] sm:text-xs text-[#6b7280]">
                      Max {MAX_DOCTOR} characters. "Dr." is added automatically.
                    </span>
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="clinic" className="hidden sm:block text-xs sm:text-sm font-medium">
                      Clinic name
                    </Label>
                    <Input
                      id="clinic"
                      placeholder="e.g. City Dental Care"
                      value={values.clinic}
                      onChange={(e) => setField("clinic", e.target.value)}
                      maxLength={MAX_CLINIC}
                      required
                      className="text-xs sm:text-base"
                    />
                    <span className="text-[10px] sm:text-xs text-[#6b7280]">
                      Max {MAX_CLINIC} characters.
                    </span>
                  </div>
                  <Separator className="my-3 sm:my-4" />
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="city" className="hidden sm:block text-xs sm:text-sm font-medium">
                      City (optional)
                    </Label>
                    <Input
                      id="city"
                      placeholder="e.g. Kolkata"
                      value={values.city}
                      onChange={(e) => setField("city", e.target.value)}
                      maxLength={MAX_CITY}
                      className="text-xs sm:text-base"
                    />
                    <span className="text-[10px] sm:text-xs text-[#6b7280]">
                      Max {MAX_CITY} characters.
                    </span>
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="phone" className="hidden sm:block text-xs sm:text-sm font-medium">
                      Clinic phone (optional)
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={values.phone}
                      onChange={(e) => setField("phone", e.target.value)}
                      className="text-xs sm:text-base"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full py-2.5 sm:py-3 text-xs sm:text-base"
                  >
                    Generate demo <ArrowRight size={14} />
                  </Button>
                </form>
              </CardContent>
            </>
          )}
        </Card>

        <p className="mt-4 sm:mt-8 text-[10px] sm:text-xs text-[#6b7280] text-center">
          The demo link is shareable — it lives entirely in the URL.
        </p>
      </div>
    </section>
  );
}
