import { Box } from "@chakra-ui/react";
import React from "react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function BusinessElectronicAccounting() {
  return (
    <div>
      <Box>
        <DefaultSeo {...SEO}
        canonical="https://www.florintechcomputercollege.com/courses/business-electronic-accounting/"
          title="Electronic Accounting Course in Ojo, Lagos | Florintech Computer College"
          description="Learn QuickBooks and business electronic accounting at Florintech Computer College in Ojo, Lagos. Ideal for students and business owners. Enroll today."
          openGraph={{
            url: "https://www.florintechcomputercollege.com/courses/business-electronic-accounting/",
            title:
              "Business Electronic Accounting | Florintech computer college",
            description:
              " Our business management courses cover the principles of business management, including strategic planning, marketing, and project management.",
            images: [
              {
                url: "https://www.florintechcomputercollege.com/images/electronicsbusiness.jpg",
                width: 800,
                height: 600,
                alt: "electronicsbusiness",
                type: "image/jpeg",
              },
            ],
            siteName: "Florintech Computer College",
          }}
          
        />
        <Header />
        <Singlecourse
          courseTitle="Business Electronic Accounting"
          courseImage={courseImages.businesselectronicaccounting}
          aboutCourseText="Keeping accurate records is easier when you know your accounting software. In this course, you will use QuickBooks and Peachtree to set up company records, enter transactions, reconcile accounts, and prepare financial reports.

Exercises are based on common bookkeeping tasks and include organizing records and working with tax-reporting concepts. This electronic accounting course is a practical introduction for anyone who wants to handle business accounts with more confidence."
          courseOutline={[
            "Computer Fundemental",
            "Microsoft office packages",
            "Introductions Peach tree Accounting",
            "Internet Essentials",
          ]}
          coursePrice="60,000"
          courseDuration="2 months"
           classType="Physical"
        />
      </Box>
    </div>
  );
};

export default BusinessElectronicAccounting;
