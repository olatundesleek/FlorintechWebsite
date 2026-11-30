import { Box } from "@chakra-ui/react";
import React from "react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function desktoppublishing() {
  return (
    <Box>
      <DefaultSeo   {...SEO}
        canonical="https://www.florintechcomputercollege.com/courses/desktop-publishing/"
        title="Desktop Publishing Course in Ojo, Lagos | Florintech Computer College"
        description="Learn desktop publishing software and techniques at Florintech, a leading computer school in Ojo, Lagos. Practical, hands-on ICT training. Register now."
        openGraph={{
          url: "https://www.florintechcomputercollege.com/courses/desktop-publishing/",
          title: "Desktop Publishing | Florintech computer college",
          description:
            " At Florintech Computer College, we offer comprehensive courses on desktop publishing that cover everything from basic concepts to advanced techniques. Our courses are designed to teach students how to use desktop publishing software to create professional documents with ease and efficiency. We provide hands-on training using the latest software tools and techniques, so you can gain practical experience in the field.",
          images: [
            {
              url: "https://www.florintechcomputercollege.com/images/DesktopPublishing.jpg",
              width: 800,
              height: 600,
              alt: "DesktopPublishing",
              type: "image/jpeg",
            },
          ],
          siteName: "Florintech Computer College",
        }}
       
      />
      <Header />
      <Singlecourse
        courseTitle=" Desktop Publishing"
        courseImage={courseImages.desktoppublishing}
        aboutCourseText="Need to put together a flyer, brochure, or newsletter? This desktop publishing course covers the layout and typography skills behind clear, polished print and digital materials. You will also learn image editing, colour, and how to prepare files for print.

The course uses CorelDRAW, Photoshop, and Microsoft Publisher. Practice projects take you from an initial idea to a finished publication, making this a useful starting point for graphic design and print production."
        courseOutline={[
          "Computer Fundamentals and information tech",
          "Typing Tutor",
          "Word Pad",
          "MS Paint",
          "Ms Word",
          "Ms Excel",
          "Adobe Page Maker / Ms Publisher",
          "Corel Draw",
          "Ms PowerPoint",
          "Internet Essentials",
        ]}
        coursePrice="60,000"
        courseDuration="3 months"
         classType="Physical"
      />
    </Box>
  );
}

export default desktoppublishing;
