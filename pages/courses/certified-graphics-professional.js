import { Box } from "@chakra-ui/react";
import React from "react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";
import { Link } from "next/link";

function CertifiedGraphicsProfessional() {
  return (
    <Box>
      <DefaultSeo
        {...SEO}
        canonical="https://www.florintechcomputercollege.com/courses/certified-graphics-professional/"
        title="Graphics Design Course in Ojo, Lagos | Florintech Computer College"
        description="Master Adobe Photoshop, Illustrator and CorelDRAW at Florintech Computer College in Ojo, Lagos. Become a certified graphics design professional. Enroll today."
        keywords="graphics course, certified graphics professional, graphic design course Ojo Lagos, computer school in Ojo, ICT training Lagos, learn Photoshop, learn Illustrator, CorelDRAW training, design course Nigeria, Florintech computer college"
        openGraph={{
          url: "https://www.florintechcomputercollege.com/courses/certified-graphics-professional/",
          title:
            "Certified Graphics Professional | Florintech computer college",
          description:
            "Our Certified Graphics Professional program is just one example of how we are helping individuals develop the skills and knowledge needed to succeed in today's competitive job marke.",
          images: [
            {
              url: "https://www.florintechcomputercollege.com/images/graphic-pic.jpg",
              width: 800,
              height: 600,
              alt: "certifiedgraphicsprofessional",
              type: "image/jpeg",
            },
          ],
          siteName: "Florintech Computer College",
        }}
      />
      <Header />
      <Singlecourse
        courseTitle="Certified Graphics Professional"
        courseImage={courseImages.graphics}
        aboutCourseText="Good graphic design starts with clear choices about colour, type, and layout. In this course, you will learn those fundamentals and practise using Adobe Photoshop, Illustrator, and CorelDRAW.

Projects include logos, posters, brand graphics, and social media designs, giving you experience with image editing, illustration, and layout. This graphic design training in Ojo, Lagos is suitable for beginners as well as learners who want to strengthen their existing skills."
        courseOutline={[
          "Introduction to Graphic Design Principles",
          "Colour Theory and Typography",
          "Layout and Composition Techniques",
          "Introduction to Adobe Photoshop",
          "Photo Editing and Image Manipulation in Photoshop",
          "Introduction to CorelDRAW",
          "Logo Design and Brand Identity Creation",
          "Flyer, Poster and Banner Design",
          "Introduction to Adobe Illustrator",
          "Vector Graphics and Illustration",
          "Introduction to Adobe InDesign",
          "Print and Digital Publication Design",
          "Social Media Graphics and Digital Content",
          "Portfolio Development and Presentation",
          "Introduction to Internet and Digital Publishing Essentials",
        ]}
        coursePrice="80,000"
        courseDuration="4 months"
        classType="Physical"
      />
    </Box>
  );
}

export default CertifiedGraphicsProfessional;
