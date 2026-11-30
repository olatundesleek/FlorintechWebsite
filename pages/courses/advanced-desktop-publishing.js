import { Box } from "@chakra-ui/react";
import React from "react";
import { courseImages } from "../../Components/images";
import SEO from "../../next-seo.config";
import { DefaultSeo } from "next-seo";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function AdvancedDesktopDublishing() {
  return (
    <Box>
      <DefaultSeo
        {...SEO}
        canonical="https://www.florintechcomputercollege.com/courses/advanced-desktop-publishing/"
        title="Advanced Desktop Publishing Course in Lagos | Florintech Computer College"
        description="Take your desktop publishing skills to the next level at Florintech, Ojo Lagos. Covers Adobe InDesign, Illustrator and Photoshop. Enroll today."
        openGraph={{
          url: "https://www.florintechcomputercollege.com/courses/advanced-desktop-publishing/",
          title: "Advanced DeskTop Publishing| Florintech computer college",
          description:
            "Learn desktop publishing at Florintech Computer College. Master tools like Corel Draw, Photoshop, and Microsoft Office. Create professional documents with hands-on training.",
          images: [
            {
              url: "https://www.florintechcomputercollege.com/images/advanceddesktoppublishing.jpg",
              width: 800,
              height: 600,
              alt: "advancedDeskTopPublishing",
              type: "image/jpeg",
            },
          ],
          siteName: "Florintech Computer College",
        }}
      />
      <Header />
      <Singlecourse
        courseTitle="Advanced Desktop Publishing"
        courseImage={courseImages.advanceddesktoppublishing}
        aboutCourseText="Already comfortable with the basics of desktop publishing? This advanced course helps you take your layouts and graphics further using Adobe InDesign, Photoshop, and Illustrator. You will practise photo retouching, vector illustration, brand design, and multi-page layouts for books and magazines.

You will also prepare artwork for print and digital publishing, working from a project brief through to final files. It is a practical next step for anyone looking to improve their advanced desktop publishing skills."
        courseOutline={[
          "All Courses in Desktop Publishing",
          "Powerpoint",
          "Adobe Photoshop",
        ]}
        coursePrice="70,000"
        courseDuration="3 months"
        classType="Physical"
      />
    </Box>
  );
}

export default AdvancedDesktopDublishing;
