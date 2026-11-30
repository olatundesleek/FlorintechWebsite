import { Box } from "@chakra-ui/react";
import React from "react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function DigitalMarketing  () {
  return (
    <div>
      <Box>
        <DefaultSeo {...SEO}
          title="Digital Marketing Course in Ojo, Lagos | Florintech Computer College"
          canonical="https://www.florintechcomputercollege.com/courses/digital-marketing/"
          description="Learn digital marketing at Florintech Computer College in Ojo, Lagos. Master SEO, social media, and content creation. Practical training for all levels. Enroll today."
          openGraph={{
            url: "https://www.florintechcomputercollege.com/courses/digital-marketing/",
            title: " Digital Marketing | Florintech computer college",
            description:
              " At Florintech Computer College, we offer a wide range of courses that cover all the major office applications.",
            images: [
              {
                url: "https://www.florintechcomputercollege.com/images/digitalmedia.jpg",
                width: 800,
                height: 600,
                alt: "digitalmarketing",
                type: "image/jpeg",
              },
            ],
            siteName: "Florintech Computer College",
          }}
          
        />
        <Header />
        <Singlecourse
          courseTitle="Digital Marketing"
         
          courseImage={courseImages.digitalmedia}
          aboutCourseText="Digital marketing brings together several ways to reach people online. In this course, you will explore SEO and keyword research, content marketing, social media strategy, and paid advertising with Google Ads and Facebook Ads.

You will plan sample campaigns, develop content and ad ideas, and look at measures such as clicks and conversions. It is a practical introduction for beginners and business owners who want to better understand online promotion."
     
          courseOutline={[
            "introduction to internet Essential",
            "content/keyword marketing",
            "introduction to online marketing",
            "search Engine optimization",
          ]}
        
          courseDuration="6 weeks"
          coursePrice="60,000"
           classType="Physical/Virtual"
        />
      </Box>
    </div>
  );
};

export default DigitalMarketing;
