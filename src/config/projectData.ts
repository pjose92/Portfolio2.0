import type { Project } from "@/types";

const projects: Project[] = [
  {
    title: "SP Landscaping",
    type: "Front-End Project",
    description:
      "Created and launched a sleek, one-page website for a landscaping business, expertly incorporating the client's desired features and functionality. Utilized a combination of HTML, CSS, and JavaScript for optimal design and performance, and deployed the site on the Netlify platform.",
    image: "/projects/spLandscape.png",
    tags: [
      { name: "HTML", id: "0_0" },
      { name: "CSS", id: "0_1" },
      { name: "JavaScript", id: "0_2" },
    ],
    source: "https://github.com/pjose92/project",
    visit: "https://www.thesplandscaping.com/",
    id: 0,
  },
  {
    title: "Magic Scroll",
    type: "Front-End Project",
    description:
      "Successfully replicated the iconic scrolling effect of the Apple AirPods Pro using a combination of HTML, CSS, and JavaScript, and successfully deployed it for use on Desktop only.",
    image: "/projects/Magic-Scroll.png",
    tags: [
      { name: "HTML", id: "1_0" },
      { name: "CSS", id: "1_1" },
      { name: "JavaScript", id: "1_2" },
    ],
    source: "https://github.com/pjose92/Apple-Like-Magic-Scroll",
    visit: "https://magicscrolling.netlify.app/",
    id: 1,
  },
  {
    title: "Password Generator",
    type: "Front-End Project",
    description:
      "Customizable Password Generator, built with the latest HTML, CSS, and JavaScript technology. With the user in mind, designed a feature-rich tool that allows you to easily create a unique and complex password with a wide range of options, including the number of characters, inclusion of letters and numbers, and more.",
    image: "/projects/passwordGenerator.png",
    tags: [
      { name: "HTML", id: "2_0" },
      { name: "CSS", id: "2_1" },
      { name: "JavaScript", id: "2_2" },
    ],
    source: "https://github.com/pjose92/passwordGenerator",
    visit: "https://nowpasswordgenerator.netlify.app/",
    id: 2,
  },
  {
    title: "Cybersecurity Attacks",
    type: "Data Analyst Project",
    description:
      "This interactive Tableau dashboard visualizes global cybersecurity attacks by type, frequency, and region. Users can explore data trends, filter by categories, and gain insights into the evolving landscape of cyber threats.",
    image: "/projects/cybersec.png",
    tags: [{ name: "Tableau", id: "3_0" }],
    source: "",
    visit:
      "https://public.tableau.com/views/CybersecurityAttacks_17439584547950/Dashboard1?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    id: 3,
  },
  {
    title: "AirBnB Seattle Listing",
    type: "Data Analyst Project",
    description:
      "This interactive Tableau dashboard analyzes Airbnb listings in Seattle, highlighting trends in price, availability, and ratings across neighborhoods to help identify the most profitable areas for rental investment.",
    image: "/projects/airbnb.png",
    tags: [{ name: "Tableau", id: "4_0" }],
    source: "",
    visit:
      "https://public.tableau.com/views/AirBnb-SeattleProject/Dashboard1?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link",
    id: 4,
  },
  {
    title: "Chicago Public Arrest Cleaning Data",
    type: "Data Analyst Project",
    description:
      "This project focuses on cleaning and preparing publicly available crime data from the Chicago Police Department for further analysis and visualization. The original dataset is large (over 2GB) and contains inconsistencies, formatting issues, and unnecessary data that were cleaned using Python and pandas.",
    image: "/projects/data-analyst-bg.jpg",
    tags: [
      { name: "Python", id: "5_0" },
      { name: "Pandas", id: "5_1" },
    ],
    source: "",
    visit: "https://github.com/pjose92/Chicago-Public-Arrest-Data",
    id: 5,
  },
  // {
  //   title: "Sunnyside",
  //   type: "Front-End Project",
  //   description:
  //     "To-Do app developed in React with class components. The App can add, cross off and clear all the list after completed. With localStorge you can refresh the page and your list will still be there.",
  //   image: "/projects/reactTodo.png",
  //   tags: [
  //     { name: "React", id: "2_0" },
  //     { name: "Material-UI", id: "2_1" },
  //   ],
  //   source: "",
  //   visit: "https://doreact.netlify.app/",
  //   id: 2,
  // },
];

export default projects;
