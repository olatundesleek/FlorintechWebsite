import { Box } from "@chakra-ui/react";
import React from "react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function digitalmediaandwebdevelopnment() {
  return (
    <Box>
      <DefaultSeo
        {...SEO}
        canonical="https://www.florintechcomputercollege.com/courses/digital-marketing-and-web-development/"
        title="Digital Marketing & Web Development Course in Lagos | Florintech"
        description="Learn digital marketing and web development together at Florintech Computer College in Ojo, Lagos. Practical training for the Nigerian digital economy. Register now."
        openGraph={{
          url: "https://www.florintechcomputercollege.com/courses/digital-marketing-and-web-development/",
          title:
            "Digital Marketing And WebDevelopnment | Florintech computer college",
          description:
            "At Florintech Computer College, we understand the importance of staying up-to-date with the latest trends and advancements in technology. That's why we offer a comprehensive range of courses in digital media and web development, designed to equip you with the skills and knowledge you need to succeed in this ever-evolving field.",
          images: [
            {
              url: "https://www.florintechcomputercollege.com/images/digitalandwebdev2.jpg",
              width: 800,
              height: 600,
              alt: "digitalandwebdevelopnment",
              type: "image/jpeg",
            },
          ],
          siteName: "Florintech Computer College",
        }}
      />
      <Header />
      <Singlecourse
        courseTitle=" Digital Marketing And Web Development"
        courseImage={courseImages.digitalandwebdev2}
        aboutCourseText="Want to understand both how a website is made and how people find it? This course combines web development with digital marketing. You will start with HTML, CSS, and JavaScript, then explore SEO, social media marketing, Google Ads, and website analytics.

The projects bring the two subjects together: build a responsive website, plan how to promote it, and use analytics to review its performance. It is a broad, practical introduction to website development and online marketing."
        courseOutline={[
          "All courses in diploma in digital media",
          "All courses in web development",
        ]}
        coursePrice="250,000"
        courseDuration="4 months"
        classType="Physical"
      />
    </Box>
  );
}

export default digitalmediaandwebdevelopnment;
