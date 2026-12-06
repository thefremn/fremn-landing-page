export type ChatStep = {
  ai: string;
  suggestion: string;
  aiFollowUp: string;
};

export type ChatScript = {
  id: string;
  label: string;
  steps: ChatStep[];
};

/* 1 · Booking (current demo) */
const booking: ChatScript = {
  id: "booking",
  label: "Booking",
  steps: [
    {
      ai: "Thank you for calling our clinic. How can we help you today?",
      suggestion: "I'd like to book an appointment",
      aiFollowUp: "Great! Which day works best for you?",
    },
    {
      ai: "Great! Which day works best for you?",
      suggestion: "Monday please",
      aiFollowUp:
        "Got it! Monday I have 10:00 AM or 3:30 PM free. Which works?",
    },
    {
      ai: "Got it! Monday I have 10:00 AM or 3:30 PM free. Which works?",
      suggestion: "3:30 PM works perfectly",
      aiFollowUp:
        "Confirmed. Monday 3:30 PM with Dr. Mehta. I'll send you a reminder 24 hours before.",
    },
  ],
};

/* 2 · Reminder before appointment */
const reminder: ChatScript = {
  id: "reminder",
  label: "Reminder",
  steps: [
    {
      ai: "Hi! This is FREMN from City Dental. Reminder: your appointment is tomorrow at 3:30 PM with Dr. Mehta.",
      suggestion: "See you then",
      aiFollowUp: "Great, see you tomorrow! Reply CANCEL if you need to call us instead.",
    },
    {
      ai: "Great, see you tomorrow! Reply CANCEL if you need to call us instead.",
      suggestion: "I need to reschedule",
      aiFollowUp:
        "No problem. I'll send available slots so you can pick a new time.",
    },
  ],
};

/* 3 · Rescheduling */
const reschedule: ChatScript = {
  id: "reschedule",
  label: "Reschedule",
  steps: [
    {
      ai: "I see you'd like to move your Monday 3:30 PM appointment.",
      suggestion: "Can we do Tuesday instead?",
      aiFollowUp:
        "Tuesday I have 11:00 AM or 2:00 PM available. Which works?",
    },
    {
      ai: "Tuesday I have 11:00 AM or 2:00 PM available. Which works?",
      suggestion: "11:00 AM works for me",
      aiFollowUp:
        "Confirmed. Tuesday 11:00 AM with Dr. Mehta. Reminder sent 24 hours before.",
    },
  ],
};

/* 4 · 6-month follow-up */
const followUp: ChatScript = {
  id: "followup",
  label: "Follow-up",
  steps: [
    {
      ai: "Hi! It's been 6 months since your last visit. Time for your follow-up checkup.",
      suggestion: "Book my follow-up",
      aiFollowUp:
        "I have openings next week. Tuesday 4 PM or Thursday 10 AM?",
    },
    {
      ai: "I have openings next week. Tuesday 4 PM or Thursday 10 AM?",
      suggestion: "Thursday 10 AM please",
      aiFollowUp:
        "Confirmed. Thursday 10 AM follow-up with Dr. Mehta. See you soon!",
    },
  ],
};

export const chatScripts: ChatScript[] = [booking, reminder, reschedule, followUp];

export const getChatScript = (id: string): ChatScript | undefined =>
  chatScripts.find((s) => s.id === id);
