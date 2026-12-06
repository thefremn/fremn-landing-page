"use client";

import { useCallback, useState } from "react";
import { PhoneCall } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CardContent } from "@/components/ui/card";
import { CardHeader } from "@/components/ui/card";
import { CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { ChatPhone } from "@/sections/howItWorks/ChatPhone";
import { demoChatScripts, getDemoChatScript } from "@/sections/howItWorks/chatScripts";

type ConversationSimulatorProps = {
  doctor: string;
  clinic: string;
  phone?: string;
};

export function ConversationSimulator({
  doctor,
  clinic,
  phone,
}: ConversationSimulatorProps) {
  const [activeId, setActiveId] = useState<string>(demoChatScripts[0].id);
  const script = getDemoChatScript(activeId) ?? demoChatScripts[0];

  const handleSelect = useCallback((id: string) => setActiveId(id), []);

  return (
    <section className="flex flex-col lg:flex-row gap-6 items-start">
      <div className="flex-shrink-0 w-full lg:w-[300px] flex flex-col gap-2">
        <h3 className="text-[12px] font-semibold text-[#6b7280] uppercase tracking-wider mb-2">
          Scenarios
        </h3>
        {demoChatScripts.map((s) => {
          const isActive = activeId === s.id;
          return (
            <Button
              key={s.id}
              onClick={() => handleSelect(s.id)}
              variant={isActive ? "default" : "outline"}
              aria-pressed={isActive}
              className="w-full justify-start rounded-lg px-4 py-4 text-[14px] font-medium text-left"
            >
              {s.label}
            </Button>
          );
        })}
      </div>

      <div className="flex-1 flex flex-col min-w-[290px]">
        <Card className="flex flex-col h-full">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <PhoneCall size={16} aria-hidden="true" />
              Live conversation
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 p-0 relative">
            <ChatPhone
              script={script}
              clinicName={clinic}
              doctorName={doctor}
              phone={phone}
              size="lg"
            />
          </CardContent>
        </Card>
      </div>

      <div className="mt-4 lg:mt-0 lg:ml-6 hidden lg:block w-[260px]">
        <Separator />
        <p className="text-[12px] text-[#6b7280] leading-relaxed">
          Each scenario uses Dr. {doctor} and {clinic}. Click a patient suggestion
          to advance the conversation.
        </p>
      </div>
    </section>
  );
}
