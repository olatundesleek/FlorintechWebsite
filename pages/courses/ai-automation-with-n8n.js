import { Box } from "@chakra-ui/react";
import React from "react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function AIAutomationWithN8N() {
  return (
    <Box>
      <DefaultSeo
        {...SEO}
        title="AI Automation with N8N Course in Ojo, Lagos | Florintech Computer College"
        description="Learn AI automation and workflow automation with N8N in Ojo, Lagos. No-code automation training for business process automation. Enroll at Florintech today."
        canonical="https://www.florintechcomputercollege.com/courses/ai-automation-with-n8n/"
        openGraph={{
          url: "https://www.florintechcomputercollege.com/courses/ai-automation-with-n8n/",
          title: "AI Automation with N8N | Florintech Computer College",
          description: "Learn AI automation, workflow automation, and process automation with N8N at Florintech Computer College in Lagos",
          images: [
            {
              url: "https://www.florintechcomputercollege.com/images/aiautomation.jpg",
              width: 800,
              height: 600,
              alt: "AI Automation with N8N Course",
              type: "image/jpeg",
            },
          ],
          siteName: "Florintech Computer College",
        }}
      />
      <Header />
      <Singlecourse
        courseTitle="AI Automation with N8N"
        courseImage={courseImages.aiautomation}
        aboutCourseText="Many routine tasks involve moving information between apps or repeating the same steps. This course shows you how to connect services and automate workflows with n8n, including ways to use AI in everyday business processes.

You will build sample workflows for syncing information, processing invoices, routing leads, responding to customer queries, and preparing reports. Along the way, you will learn how to decide what is worth automating and how to test a workflow before relying on it."
        courseOutline={[
          "Introduction to Automation and N8N",
          "N8N Interface and Core Concepts",
          "Workflow Basics and Nodes",
          "Triggers and Execution",
          "Understanding APIs",
          "HTTP Requests and API Integration",
          "Creating Your First Workflow",
          "Conditional Logic and Routing",
          "Error Handling and Retry Logic",
          "Data Transformation",
          "Working with JSON",
          "Google Workspace Integration",
          "Email Automation",
          "Airtable and Database Integration",
          "Slack and Communication Tools",
          "Webhook Configuration",
          "Scheduling and Automation",
          "Introduction to AI Integration",
          "OpenAI and ChatGPT Integration",
          "AI-Powered Workflow Creation",
          "Document Processing with AI",
          "Customer Service Automation",
          "Lead Generation and Qualification",
          "Invoice and Data Processing",
          "Building Multi-Step Workflows",
          "Deployment and Monitoring",
          "Real-World Business Use Cases",
          "Final Project: Complete Automation Solution",
        ]}
        coursePrice="150,000"
        courseDuration="6 weeks"
        classType="Physical/Virtual"
      />
    </Box>
  );
}

export default AIAutomationWithN8N;
