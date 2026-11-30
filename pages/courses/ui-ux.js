import { Box } from "@chakra-ui/react";
import React from "react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function uiux() {
  return (
    <div>
      <Box>
        <DefaultSeo
          {...SEO}
          title="UI/UX Design Course in Ojo, Lagos | Florintech Computer College"
          canonical="https://www.florintechcomputercollege.com/courses/ui-ux/"
          description="Learn UI/UX design at Florintech Computer College in Ojo, Lagos. Master wireframing, prototyping, and user research with expert instructors. Enroll today."
          openGraph={{
            url: "https://www.florintechcomputercollege.com/courses/ui-ux/",
            title: "UI/UX | Florintech Computer College",
            description:
              "Learn UI/UX design at Florintech Computer College. Master design principles, user research, wireframing, and prototyping from industry professionals. Enhance your skills and advance your career in UI/UX with our comprehensive course. Duration: 4 months. Certification included. Enroll now.",
            images: [
              {
                url: "https://www.florintechcomputercollege.com/images/ui2.jpg",
                width: 800,
                height: 600,
                alt: "ui/ux",
                type: "image/jpeg",
              },
            ],
            siteName: "Florintech Computer College",
          }}
        />
        <Header />
        <Singlecourse
          courseTitle="UI/UX"
          courseImage={courseImages.ux}
          aboutCourseText="Good interface design starts with understanding the people who will use it. This UI/UX design course introduces user research, wireframing, interaction design, and prototyping with Figma and Adobe XD.

You will turn user needs into interface ideas, make clickable prototypes, and refine your designs using feedback. App and website exercises give you practice with the UX design process and examples of your work to build on."
          courseOutline={["Figma", "Adobe xd", "Adobe Illustrator"]}
          coursePrice="200,000"
          courseDuration="3 months"
          classType="Physical/Virtual"
        />
      </Box>
    </div>
  );
}

export default uiux;
