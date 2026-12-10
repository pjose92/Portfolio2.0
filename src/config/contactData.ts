
const contactData = {
  name: "Jose Perez Guerrero",

  email: "pjose14.jp38@yahoo.com",

  location: {
    city: "Chicago",
    state: "Illinois",
    short: "Chicago, IL",
    full: "Chicago, Illinois",
  },

  resumeUrl:
    "https://docs.google.com/document/d/14wHyRBLSzkqMdSVVo5pgYPOPM74IW8BTFRcnyfbyw58/edit",

  availability: {
    isAvailable: true,
    label: "Open to opportunities",
  },

  tagline: "Engineering. Analytics. Finance.",

  emailSubject: "Contact from your Portfolio",
} as const;

// Generate the email link consistently across the website.
export const contactEmailUrl =
  `mailto:${contactData.email}?subject=${encodeURIComponent(
    contactData.emailSubject
  )}`;

export default contactData;
