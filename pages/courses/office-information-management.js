import { Box } from "@chakra-ui/react";
import React from "react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function officeinformationmgt () {
  return (
    <Box>
      <DefaultSeo    {...SEO}
        title="Office Information Management Course in Lagos | Florintech"
        canonical="https://www.florintechcomputercollege.com/courses/office-information-management/"
        description="Learn modern office information management at Florintech Computer College in Ojo, Lagos. Practical digital skills for office professionals. Register now."
        openGraph={{
          url: "https://www.florintechcomputercollege.com/courses/office-information-management/",
          title: "Office information managnment | Florintech computer college",
          description:
            " At Florintech Computer College, we recognize the importance of efficient information management in our day-to-day operations. Our staff and faculty members rely on accurate and timely information to make informed decisions, manage resources effectively, and deliver quality education to our students.",
          images: [
            {
              url: "https://www.florintechcomputercollege.com/images/officemgt.jpg",
              width: 800,
              height: 600,
              alt: "officemgt",
              type: "image/jpeg",
            },
          ],
          siteName: "Florintech Computer College",
        }}
     
      />
      <Header />
      <Singlecourse
        courseTitle="Office Information Management"
        courseImage={courseImages.officemgt}
        aboutCourseText="Keeping office information organized takes a mix of good processes and practical computer skills. In this course, you will work with Microsoft Office, create business documents, organize digital files, and use spreadsheets to track information.

You will also explore Adobe tools for professional documents and Peachtree for financial records. The exercises focus on common administrative tasks and how these tools can support everyday office work."
        courseOutline={[
          "computer Fundementals",
          "Microsoft Office Packages",
          "Adobe pagemaker",
          "Corel Draw",
          "Introduction to Peachtree accounting",
          "Internet Essentails",
        ]}
        courseDuration="4 months"
        coursePrice="80,000"
        classType="Physical"
      />
    </Box>
  );
}

export default officeinformationmgt;
