import { Box } from "@chakra-ui/react";
import React from "react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function VideoEditing() {
  return (
    <Box>
      <DefaultSeo
        {...SEO}
        title="Video Editing Course in Ojo, Lagos | Florintech Computer College"
        description="Learn professional video editing in Ojo, Lagos. Master DaVinci Resolve, Adobe Premiere Pro, and video production techniques. Hands-on video editing training at Florintech."
        canonical="https://www.florintechcomputercollege.com/courses/video-editing/"
        openGraph={{
          url: "https://www.florintechcomputercollege.com/courses/video-editing/",
          title: "Professional Video Editing Course | Florintech Computer College",
          description: "Learn video editing and video production at Florintech Computer College in Lagos",
          images: [
            {
              url: "https://www.florintechcomputercollege.com/images/videoediting.jpg",
              width: 800,
              height: 600,
              alt: "Video Editing and Production Course",
              type: "image/jpeg",
            },
          ],
          siteName: "Florintech Computer College",
        }}
      />
      <Header />
      <Singlecourse
        courseTitle="Professional Video Editing"
        courseImage={courseImages.videoediting}
        aboutCourseText="A good edit helps the viewer follow the story. In this video editing course, you will work with shot selection, pacing, colour correction, and effects using software such as Adobe Premiere Pro.

Practice projects include promotional videos, vlogs, and short sequences. You will learn how to shape footage for different audiences and platforms while building a foundation in video production and editing."
        courseOutline={[
          "Introduction to Video Production and Editing",
          "Understanding Cinematography and Shot Composition",
          "Video Formats and Frame Rates",
          "Introduction to Adobe Premiere Pro",
          "Non-Linear Editing Basics",
          "Organizing and Importing Footage",
          "Rough Cut and Fine Editing",
          "Transitions and Effects",
          "Color Correction Fundamentals",
          "Color Grading Techniques",
          "Audio Editing and Mixing",
          "Title and Graphics Integration",
          "Adobe Premiere Pro Essentials",
          "Working with Multiple Camera Angles",
          "Keyframing and Animation",
          "Visual Effects (VFX) Basics",
          "Motion Graphics and Titles",
          "Export and Optimization for Different Platforms",
          "Video for Social Media",
          "Creating Promotional Videos",
          "Documentary Editing Techniques",
          "Livestream Editing",
          "Building a Video Portfolio",
          "Freelancing as a Video Editor",
          "Final Project: Complete Video Production",
        ]}
        coursePrice="250,000"
        courseDuration="2 months"
        classType="Physical"
      />
    </Box>
  );
}

export default VideoEditing;
