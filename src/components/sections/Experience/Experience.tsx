import type { SectionProps } from "@/types";

import SectionHeading from "@/components/ui/SectionHeading";
import experiencesData from "@/config/experienceData";

import ExperienceCard from "./ExperienceCard";

import {
  ExperienceContainer,
  ExperienceTimeline,
} from "./Experience.styles";

// Display professional experience in reverse chronological order.
const sortedExperiences = [...experiencesData].sort(
  (first, second) =>
    second.startDate.localeCompare(first.startDate)
);

function Experience({ id, ref }: SectionProps) {
  return (
    <ExperienceContainer
      id={id}
      ref={ref}
      aria-labelledby="experience-heading"
    >
      <SectionHeading
        id="experience-heading"
        eyebrow="Professional experience"
        description="A multidisciplinary background spanning software engineering, analytical problem-solving, and industrial operations."
      >
        Experience across technology and business.
      </SectionHeading>

      <ExperienceTimeline>
        {sortedExperiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            experience={experience}
          />
        ))}
      </ExperienceTimeline>
    </ExperienceContainer>
  );
}

export default Experience;
