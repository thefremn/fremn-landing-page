export type SanitizedDemoParams = {
  doctor: string;
  clinic: string;
  city: string;
};

export type TabId =
  | "conversation"
  | "timeline"
  | "no-shows"
  | "controls"
  | "staff";

export type Tab = {
  id: TabId;
  label: string;
  icon: React.ReactNode;
};
