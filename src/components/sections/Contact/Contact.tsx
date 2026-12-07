
import type { SectionProps } from "@/types";

import {
  ContactSection,
  ContactInterest,
  ContactHead,
  ContactSummary,
  ContactButton,
} from "./Contact.styles";

function Contact({ id, ref }: SectionProps) {
  return (
    <ContactSection id={id} ref={ref}>
      <ContactInterest className="contact-heading">
        Are you still interested?
      </ContactInterest>

      <ContactHead className="contact-subhead">
        Get In Touch!
      </ContactHead>

      <ContactSummary className="contact-summary">
        I am looking for new opportunities. You can always contact me via email.
        Whether you contact me for an issue, questions, comments or just for a
        greeting, I will answer you.
      </ContactSummary>

      <ContactButton
        href="mailto:pjose14.jp38@yahoo.com?subject=Contact from your Portfolio"
        className="boxButton"
        aria-label="Contact"
      >
        Contact Me
      </ContactButton>
    </ContactSection>
  );
}

export default Contact;
