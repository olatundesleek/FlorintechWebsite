import { Box } from "@chakra-ui/react";
import React from "react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function WebDevelopment() {
  return (
    <Box>
      <DefaultSeo
        {...SEO}
        title="Web Development Course in Ojo, Lagos | Florintech Computer College"
        keywords="web development course in ojo, web development course in lagos, web development training in ojo, web development training in lagos, web design course in ojo, web design course in lagos, learn web development in ojo, learn web development in lagos"
        description="Learn web development in Ojo, Lagos at Florintech Computer College. Master HTML, CSS, JavaScript and more with 100% practical ICT training. Register today."
        canonical="https://www.florintechcomputercollege.com/courses/web-development/"
        openGraph={{
          url: "https://www.florintechcomputercollege.com/courses/web-development/",
          title: "Web Development | Florintech computer college",
          description:
            "Learn web development courses at Florintech, the top computer school in Ojo, Lagos. Gain ICT training in coding, frontend, backend & web design skills.",
          images: [
            {
              url: "https://www.florintechcomputercollege.com/images/webdevelopment.jpg",
              width: 800,
              height: 600,
              alt: "web development",
              type: "image/jpeg",
            },
          ],
          siteName: "Florintech Computer College",
        }}
      />
      <Header />
      <Singlecourse
        courseTitle="Website Development"
        courseImage={courseImages.webdevelopment}
        aboutCourseText="This web development course starts with the building blocks of a website: HTML for structure, CSS for layout and styling, and JavaScript for interactivity. You will also learn to make pages work across mobile and desktop screens.

As you build complete pages and small projects, you will see how the browser, page structure, and server fit together. The course is a hands-on introduction for beginners who want to learn how websites are made."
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
          "Introduction to content management system(CMS).",
        ]}
        coursePrice="200,000"
        courseDuration="3 months"
        classType="Physical"
      />
    </Box>
  );
}

export default WebDevelopment;
