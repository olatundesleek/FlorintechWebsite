import { Box } from "@chakra-ui/react";
import React from "react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function WebDesignWithWordpress() {
  return (
    <Box>
      <DefaultSeo
        {...SEO}
        title="Web Design with WordPress Course in Ojo, Lagos | Florintech"
        description="Learn to build and customize professional websites with WordPress at Florintech Computer College in Ojo, Lagos. Practical training for beginners. Register now."
        canonical="https://www.florintechcomputercollege.com/courses/web-design-with-wordpress/"
        openGraph={{
          url: "https://www.florintechcomputercollege.com/courses/web-design-with-wordpress/",
          title: "Web Design with wordpress | Florintech computer college",
          description:
            "Learn web design with WordPress at Florintech Computer College! Master how to build and customize professional, responsive websites using the world’s leading CMS. Perfect for beginners and aspiring web designers. Enroll now to create stunning websites without coding!",
          images: [
            {
              url: "https://www.florintechcomputercollege.com/images/wordpress.jpg",
              width: 800,
              height: 600,
              alt: "web design with wordpress",
              type: "image/jpeg",
            },
          ],
          siteName: "Florintech Computer College",
        }}
      />
      <Header />
      <Singlecourse
        courseTitle="Website Design with Wordpress"
        courseImage={courseImages.wordpress}
        aboutCourseText="WordPress lets you build and manage websites without writing every feature from scratch. In this course, you will set up a site, choose and customize a theme, work with plugins, organize content, and prepare the site for launch.

You will practise by creating sites such as a portfolio, restaurant website, or online store, and learn the basics of SEO and maintenance. This WordPress web design course is a practical introduction for anyone starting out with website creation."
        courseOutline={[
          "Introduction to Web Design & WordPress",
          "Exploring the WordPress Dashboard",
          "Wordpress Localhost and Cpanel installation ",
          "WordPress Themes & Customization",
          "Plugins – Extending WordPress Functionality",
          "Building Your Website Layout",
          "Content Creation & Management",
          "SEO & Website Optimization",
          "E-commerce with WordPress (Optional)",
          "Website Security & Maintenance",
          "Launching & Managing Your Website",
          "Final Project",
        ]}
        coursePrice="100,000"
        courseDuration="6 weeks"
        classType="Physical/Virtual"
      />
    </Box>
  );
}

export default WebDesignWithWordpress;
