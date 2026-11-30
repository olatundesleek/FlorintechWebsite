import { Box } from "@chakra-ui/react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import React from "react";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function officeapplication (){
  return (
    <div>
      <Box>
        <DefaultSeo
         {...SEO}
          title="Microsoft Office Application Course in Ojo, Lagos | Florintech"
          canonical="https://www.florintechcomputercollege.com/courses/office-application/"
          description="Master Microsoft Office applications at Florintech Computer College in Ojo, Lagos. Essential digital skills for students and professionals. Enroll today."
          openGraph={{
            url: "https://www.florintechcomputercollege.com/courses/office-application/",
            title: "Office Application | Florintech computer college",
            description:
              "learn Microsoft Office applications like Word, Excel, PowerPoint, and Access. Enroll now and boost your career productivity.",
            images: [
              {
                url: "https://www.florintechcomputercollege.com/images/officeapplication.jpg",
                width: 800,
                height: 600,
                alt: "office application",
                type: "image/jpeg",
              },
            ],
            siteName: "Florintech Computer College",
          }}
         
        />
        <Header />
        <Singlecourse
          courseTitle="Office Application"
          courseImage={courseImages.officeapplication}
          aboutCourseText='Word, Excel, and PowerPoint are useful in many workplaces and study settings. This Microsoft Office course covers creating and formatting documents, organizing information and using formulas in spreadsheets, and putting together clear presentations.

You will practise with tasks such as reports, spreadsheets, and slide decks. The course is suitable for beginners or anyone who wants to refresh their office-computer skills.'
        
          courseOutline={[
            "Computer fundemantals and information tech",
            "Ms Word",
            "Ms Excel",
            "Ms PowerPoint",
            "Internet Essentials",
          ]}
         
          coursePrice="30,000"
          courseDuration="1 month"
          classType="Physical"
        />
      </Box>
    </div>
  );
};

export default officeapplication;
