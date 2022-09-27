import Link from "next/link";
import React from "react";
import {
  AboutArticle,
  AboutContainer,
  AboutHighlight,
  AboutHashtag,
  AboutTechnologies,
  AboutListItem,
  AboutListContainer,
} from "./About.styles";

function About(props, ref) {
  return (
    <AboutContainer id={props.id} ref={ref}>
      <h2 className="title-count">About Me</h2>
      <AboutArticle>
        <div className="about-summary">
          <p>
            Hi there! My name is Jose Perez and I am always ready to start a
            new project and start building amazing things on the internet.
          </p>
          <span>So, who am I? </span>
          <p>
            I am a Frontend Engineer with experience in e-commerce. 
            I am currently based in{" "}
              <AboutHighlight
                aria-label="Chicago"
                rel="noreferrer noopener"
              >
                Chicago
              </AboutHighlight>
           {" "}
            and I worked as a{" "}
              <AboutHighlight
                aria-label="Jose"
                rel="noreferrer noopener"
              >
                Frontend Engineer
              </AboutHighlight>{" "}
            at{" "}
            <Link href="https://foxtrotco.com/home" passHref>
              <AboutHighlight
                aria-label="Foxtrot"
                target="_blank"
                rel="noreferrer noopener"
              >
                Foxtrot
              </AboutHighlight>
            </Link>{" "}.
          </p>
          <p>
            I have always loved creating things that rely on new technologies,
            especially in the{" "}
            {/* <Link href="https://github.com/topics/frontend" passHref> */}
              <AboutHashtag
                aria-label="Front-End"
                // target="_blank"
                // rel="noreferrer noopener"
              >
                #Front-End
              </AboutHashtag>
            {/* </Link> */}. 
            My goal is to improve my skills and best practices. I love
            building web applications with {" "}
            {/* <Link href="https://github.com/topics/react" passHref> */}
              <AboutHashtag
                aria-label="React"
                // target="_blank"
                // rel="noreferrer noopener"
              >
                #React
              </AboutHashtag>
            {/* </Link>  */}
            and
            {/* <Link href="https://github.com/topics/react" passHref> */}
              <AboutHashtag
                aria-label="React"
                // target="_blank"
                // rel="noreferrer noopener"
              >
                #NextJS
              </AboutHashtag>
            {/* </Link> */}
            .
          </p>

          <AboutTechnologies>
            <p>Here are some technologies I have already working on:</p>
            <AboutListContainer>
              <AboutListItem>React</AboutListItem>
              <AboutListItem>NextJS</AboutListItem>
              <AboutListItem>Styled-Components</AboutListItem>
              <AboutListItem>HTML</AboutListItem>
              <AboutListItem>CSS</AboutListItem>
              <AboutListItem>JavaScript</AboutListItem>
              <AboutListItem>Jest</AboutListItem>
              <AboutListItem>Storybook</AboutListItem>
              <AboutListItem>Figma</AboutListItem>
            </AboutListContainer>
          </AboutTechnologies>
        </div>
      </AboutArticle>
    </AboutContainer>
  );
}

export default React.forwardRef(About);
