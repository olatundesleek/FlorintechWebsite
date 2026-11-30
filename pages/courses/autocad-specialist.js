import { Box } from "@chakra-ui/react";
import React from "react";
import SEO from "../../next-seo.config";
import { DefaultSeo } from "next-seo";

import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function AutocadSpecialist() {
  return (
    <div>
      <Box>
        <DefaultSeo
          {...SEO}
          canonical="https://www.florintechcomputercollege.com/courses/autocad-specialist/"
          title="AutoCAD Specialist Course in Ojo, Lagos | Florintech Computer College"
          description="Become an AutoCAD specialist at Florintech Computer College in Ojo, Lagos. Training for architects, engineers and designers. Practical ICT training. Register now."
          openGraph={{
            url: "https://www.florintechcomputercollege.com/courses/autocad-specialist/",
            title: "AutoCad Specialist | Florintech computer college",
            description:
              " At Florintech Computer College, our AutoCAD Specialist program is designed to give students a comprehensive understanding of the software and how it's used in real-world applications.",
            images: [
              {
                url: "https://www.florintechcomputercollege.com/images/autocad.jpg",
                width: 800,
                height: 600,
                alt: "autocadSpecialist",
                type: "image/jpeg",
              },
            ],
            siteName: "Florintech Computer College",
          }}
        />
        <Header />
        <Singlecourse
          courseTitle="AutoCad Specialist Course"
          courseImage={courseImages.autocad}
          aboutCourseText="Use AutoCAD to turn design ideas into accurate technical drawings. The course covers 2D drafting and 3D design, along with layers, annotations, dimensioning, and the conventions that make drawings easy to read.

You will practise with building plans and mechanical components, then prepare drawings for professional use. This AutoCAD training in Ojo, Lagos is suited to learners interested in drafting, architecture, engineering, or construction."
          courseOutline={["Autocad 2D", "Autocad 3D"]}
          coursePrice="200,000"
          courseDuration="2 months"
          classType="Physical/Virtual"
        />
      </Box>
    </div>
  );
}

export default AutocadSpecialist;
