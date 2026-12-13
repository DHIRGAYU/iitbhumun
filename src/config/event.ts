// Single source of truth for edition details. Update here, not in components.
export const EVENT = {
  name: "IIT BHU MUN",
  edition: "15th Edition",
  year: 2027,
  tagline: "Rise. Speak. Resolve.",
  datesLong: "12th – 14th February 2027",
  datesShort: "12–14 Feb 2027",
  // Opening day, 9:00 AM IST. The hero countdown runs to this moment.
  startsAt: new Date("2027-02-12T09:00:00+05:30"),
  endsAt: new Date("2027-02-15T00:00:00+05:30"),
  registrationOpen: false,
  venue: "IIT (BHU), Varanasi",
  email: "secretariat@iitbhumun.in",
} as const;
