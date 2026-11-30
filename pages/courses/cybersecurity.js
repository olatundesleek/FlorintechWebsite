import { Box } from "@chakra-ui/react";
import React from "react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";
import { Link } from "next/link";

function Cybersecurity() {
  return (
    <Box>
      <DefaultSeo {...SEO}
      canonical="https://www.florintechcomputercollege.com/courses/cybersecurity/"
        title="Cybersecurity Course in Ojo, Lagos | Florintech Computer College"
        description="Start a career in cybersecurity at Florintech Computer College in Ojo, Lagos. Our Junior Security Analyst course is ideal for beginners. Register now."
        openGraph={{
          url: "https://www.florintechcomputercollege.com/courses/cybersecurity/",
          title:
            "Cybersecurity | Florintech computer college",
          description:
            "Enroll in our Junior Security Analyst course to learn cybersecurity from the ground up. Gain practical skills in network security, cryptography, cloud security, and more to kickstart your career in cybersecurity. Perfect for beginners!.",
          images: [
            {
              url: "https://www.florintechcomputercollege.com/images/cybersecurity.jpg",
              width: 800,
              height: 600,
              alt: "cybersecurity",
              type: "image/jpeg",
            },
          ],
          siteName: "Florintech Computer College",
        }}
        
      />
      <Header />
      <Singlecourse
        courseTitle="Cybersecurity"
        courseImage={courseImages.Cybersecurity}
        aboutCourseText="Curious about how organizations protect their systems and data? This cybersecurity course introduces network security, threat analysis, encryption, secure coding, and security frameworks.

You will work through guided examples involving suspicious network activity, database protection, and incident response. The course provides a foundation in information security and a chance to practise applying security concepts to common scenarios."
        courseOutline={[
          "Introduction to Cybersecurity",
  "Cyber Threats and Attacks",
  "Network Security",
  "Cryptography",
  "Endpoint Security",
  "Web Application Security",
  "Cloud Security",
  "Identity and Access Management (IAM)",
  "Security Operations",
  "Risk Management and Compliance",
  "Cybersecurity Frameworks and Standards",
  "Emerging Technologies and Trends",
  "Cybersecurity Careers and Skills",
  "Capstone Project"
        ]}
        coursePrice="300,000"
        courseDuration="3 months"
         classType="Physical & Virtual"
      />
    </Box>
  );
}

export default Cybersecurity;
