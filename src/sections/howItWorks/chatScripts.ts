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
      ai: "Hi! Reminder: your appointment is tomorrow at 3:30 PM with Dr. Mehta.",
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

/* ── Expanded demo scenarios (personalized via clinicName/doctorName) ── */

const bookingAfterMissedCall: ChatScript = {
  id: "booking-missed-call",
  label: "Booking after missed call",
  steps: [
    {
      ai: "Hi {{patient}}, {{clinic}} here. We saw you called earlier and missed our line. Would you like to book an appointment with Dr. {{doctor}}?",
      suggestion: "Yes, please book me",
      aiFollowUp: "Great! Dr. {{doctor}} has Tuesday 10:00 AM or Thursday 2:00 PM available. Which works for you?",
    },
    {
      ai: "Great! Dr. {{doctor}} has Tuesday 10:00 AM or Thursday 2:00 PM available. Which works for you?",
      suggestion: "Tuesday 10:00 AM",
      aiFollowUp:
        "Confirmed. Tuesday 10:00 AM with Dr. {{doctor}} at {{clinic}}. A reminder will be sent 24 hours before your visit.",
    },
  ],
};

const rescheduling: ChatScript = {
  id: "rescheduling",
  label: "Rescheduling",
  steps: [
    {
      ai: "Hi {{patient}}, you have an appointment tomorrow at 3:00 PM with Dr. {{doctor}} at {{clinic}}. Need to change it?",
      suggestion: "Yes, reschedule",
      aiFollowUp:
        "No problem. I have Wednesday 11:00 AM or Friday 4:00 PM open with Dr. {{doctor}}. Which do you prefer?",
    },
    {
      ai: "No problem. I have Wednesday 11:00 AM or Friday 4:00 PM open with Dr. {{doctor}}. Which do you prefer?",
      suggestion: "Friday 4:00 PM",
      aiFollowUp:
        "Confirmed. Friday 4:00 PM with Dr. {{doctor}}. Your reminder has been updated.",
    },
  ],
};

const cancellationWaitlist: ChatScript = {
  id: "cancellation-waitlist",
  label: "Cancellation + waitlist fill",
  steps: [
    {
      ai: "Hi {{patient}}, {{clinic}} here. We need to move your Monday 9:00 AM slot with Dr. {{doctor}}. Sorry for the inconvenience.",
      suggestion: "That's OK, rebook me",
      aiFollowUp:
        "Thank you for understanding. I've offered your slot to our waitlist and booked you for Wednesday 11:00 AM with Dr. {{doctor}} instead.",
    },
    {
      ai: "Thank you for understanding. I've offered your slot to our waitlist and booked you for Wednesday 11:00 AM with Dr. {{doctor}} instead.",
      suggestion: "Sounds good",
      aiFollowUp:
        "You're all set. A confirmation was sent to your WhatsApp. See you Wednesday!",
    },
  ],
};

const priceInsurance: ChatScript = {
  id: "price-insurance",
  label: "Price / insurance question",
  steps: [
    {
      ai: "Hello! {{clinic}} here. How can I help you today?",
      suggestion: "What does a checkup cost?",
      aiFollowUp:
        "A routine dental checkup with Dr. {{doctor}} is ₹600. We accept most major insurance plans. Would you like me to check your coverage?",
    },
    {
      ai: "A routine dental checkup with Dr. {{doctor}} is ₹600. We accept most major insurance plans. Would you like me to check your coverage?",
      suggestion: "Yes please",
      aiFollowUp:
        "I've sent your details to our billing team. They'll confirm your coverage and get back to you on WhatsApp within an hour.",
    },
  ],
};

const emergencyTriage: ChatScript = {
  id: "emergency-triage",
  label: "Emergency triage",
  steps: [
    {
      ai: "Hi {{patient}}, {{clinic}} here. It sounds like you need urgent care. Are you in pain right now?",
      suggestion: "Yes, severe pain",
      aiFollowUp:
        "Please call {{clinic}} immediately at {{phone}}. Dr. {{doctor}} or our on-call staff will see you straight away. If this is a medical emergency, dial emergency services.",
    },
  ],
};

const afterHours: ChatScript = {
  id: "after-hours",
  label: "After-hours (2 AM, Sunday)",
  steps: [
    {
      ai: "Hello {{patient}}, thanks for messaging {{clinic}}. It's 2:00 AM on Sunday and our clinic is closed, but we're here 24/7. How can I help?",
      suggestion: "Book an appointment",
      aiFollowUp:
        "Dr. {{doctor}} is available Monday from 9:00 AM. I've reserved Monday 9:30 AM for you. Shall I confirm it?",
    },
    {
      ai: "Dr. {{doctor}} is available Monday from 9:00 AM. I've reserved Monday 9:30 AM for you. Shall I confirm it?",
      suggestion: "Yes confirm",
      aiFollowUp:
        "Confirmed! Monday 9:30 AM with Dr. {{doctor}} at {{clinic}}. We'll remind you 24 hours before.",
    },
  ],
};

export const demoChatScripts: ChatScript[] = [
  bookingAfterMissedCall,
  rescheduling,
  cancellationWaitlist,
  priceInsurance,
  emergencyTriage,
  afterHours,
];

export const getDemoChatScript = (id: string): ChatScript | undefined =>
  demoChatScripts.find((s) => s.id === id);
