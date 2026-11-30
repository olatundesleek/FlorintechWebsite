import { Box } from "@chakra-ui/react";
import { DefaultSeo } from "next-seo";
import SEO from "../../next-seo.config";
import { courseImages } from "../../Components/images";
import Header from "../../Components/Header";
import Singlecourse from "../../Components/single-course/Singlecourse";

function DataAnalysis() {
  return (
    <Box>
      <DefaultSeo
        {...SEO}
        title="Data Analysis Course in Ojo, Lagos | Florintech Computer College"
        keywords="data analysis course in ojo, data analysis course in lagos, data analysis training in ojo, data analysis training in lagos, data analytics course in ojo, data analytics course in lagos, learn data analysis in ojo, learn data analysis in lagos"
        description="Learn data analysis with Excel, SQL, Power BI and Python at Florintech Computer College in Ojo, Lagos. Hands-on training for aspiring analysts. Register now."
        canonical="https://www.florintechcomputercollege.com/courses/data-analysis/"
        openGraph={{
          url: "https://www.florintechcomputercollege.com/courses/data-analysis/",
          title: "Data Analysis | Florintech Computer College",
          description:
            "Learn Data Analysis at Florintech, Ojo’s trusted computer school. Gain ICT training in Excel, SQL, Power BI, Python, and data visualization for real-world projects.",
          images: [
            {
              url: "https://www.florintechcomputercollege.com/images/data-analysis.jpg",
              width: 800,
              height: 600,
              alt: "data analysis",
              type: "image/jpeg",
            },
          ],
          siteName: "Florintech Computer College",
        }}
      />
      <Header />
      <Singlecourse
        courseTitle="Data Analysis"
        courseImage={courseImages.dataanalysis}
        aboutCourseText="Learn to make sense of data using Excel, SQL, Power BI, pandas, and Python. The course takes you through gathering and cleaning data, looking for patterns, and presenting what you find in charts, reports, and dashboards.

You will practise with sales, customer, and financial datasets, asking questions such as which products are performing well or where customers may be dropping off. This hands-on data analysis training in Ojo, Lagos gives you experience with the tools and steps involved in a typical analysis."
        courseOutline={[
          "Introduction to Data Analysis",
          "Microsoft Excel for Data Analysis",
          "Data Cleaning and Transformation",
          "Descriptive Statistics and Data Summarization",
          "SQL for Data Analysis",
          "Data Visualization with Excel and Power BI",
          "Introduction to Python for Data Analysis",
          "Working with Pandas and NumPy",
          "Exploratory Data Analysis (EDA)",
          "Data Storytelling and Presentation",
          "Dashboards and Interactive Reports",
          "Case Studies and Real-World Projects",
        ]}
        coursePrice="250,000"
        courseDuration="3 months"
        classType="Physical/Virtual"
      />
    </Box>
  );
}

export default DataAnalysis;
