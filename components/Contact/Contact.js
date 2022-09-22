import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BitmojiContainer,
  ContactSection,
  ContactInterest,
  ContactHead,
  ContactSummary,
  ContactButton,
} from "./Contact.styles";

function Contact(props, ref) {
  return (
    <ContactSection id={props.id} ref={ref}>
      <ContactInterest className="contact-heading">
        Are you still interested ?
      </ContactInterest>
      <ContactHead className="contact-subhead">Get In Touch!</ContactHead>
      <ContactSummary className="contact-summary">
        I am looking for new opportunities. You can always
        contact me via email. Whether you contact me for an issue, questions,
        comments or just for a greeting, I will answer you.
      </ContactSummary>
      <Link
        href="mailto:pjose14.jp38@yahoo.com.com?subject=Contact from your Portfolio"
        passHref={true}
      >
        <ContactButton className="boxButton" aria-label="Contact">
          Contact Me
        </ContactButton>
      </Link>
    </ContactSection>
  );
}

export default React.forwardRef(Contact);
