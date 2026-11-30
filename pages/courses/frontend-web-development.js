import { Box } from "@chakra-ui/react";
import React from "react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function WebDevelopmentWithReact() {
  return (
    <Box>
      <DefaultSeo
        {...SEO}
        title="Frontend Web Development with React.js in Lagos | Florintech"
        description="Take our React.js frontend development course in Ojo, Lagos. Build modern web apps with hands-on practical training. Enroll at Florintech Computer College today."
        canonical="https://www.florintechcomputercollege.com/courses/frontend-web-development/"
        openGraph={{
          url: "https://www.florintechcomputercollege.com/courses/frontend-web-development/",
          title: "Web Development | Florintech computer college",
          description: "learn web development at Florintech Computer College",
          images: [
            {
              url: "https://www.florintechcomputercollege.com/images/reactjsimg.png",
              width: 800,
              height: 600,
              alt: "web development with React Js",
              type: "image/png",
            },
          ],
          siteName: "Florintech Computer College",
        }}
      />
      <Header />
      <Singlecourse
        courseTitle="Front-End website Development with React Js"
        courseImage={courseImages.reactjs}
        aboutCourseText="React is used for much more than small practice apps. This front-end web development course starts with JavaScript and modern web fundamentals, then covers React components, routing, forms, state management, API integration, testing, and deployment.

As you learn, you can apply these skills to larger projects such as an e-commerce storefront, an analytics dashboard, a booking platform, or a content management interface. The course includes the building blocks for interactive features like searchable data and user accounts, so your work can show how a complete frontend fits together."
        courseOutline={[
          "Introduction to Web Development.",
          "HTML Fundamentals",
          "CSS Fundamentals",
          "JavaScript Basics",
          "JavaScript Functions and DOM Manipulation.",
          "JavaScript Events and Event Handling",
          "HTML Forms and Input Validation",
          "CSS Layout Techniques",
          "CSS Flexbox and Grid",
          "Responsive Web Design",
          "JavaScript ES6 Features",
          "Asynchronous JavaScript (Promises and Async/Await)",
          "JavaScript Modules",
          "Browser Storage (LocalStorage and SessionStorage)",
          "AJAX and Fetch API",
          "JavaScript Debugging and Tools",
          "Introduction to React.js and its Ecosystem",
          "Setting Up React.js Development Environment",
          "React Components and JSX",
          "State and Props",
          "Handling Events in React",
          "Building Simple React Applications",
          "Routing with React Router",
          "State Management with Context API and Redux",
          "Form Handling in React",
          "API Integration and Fetching Data",
          "Error Handling and Validation",
          "Testing React Components",
          "Project Planning and Design",
          "Building a Full-Fledged React Application",
          "Implementing User Authentication",
          "Optimizing Performance",
          "Deploying React Applications",
        ]}
        coursePrice="300,000"
        courseDuration="4 months"
        classType="Physical"
      />
    </Box>
  );
}

export default WebDevelopmentWithReact;
