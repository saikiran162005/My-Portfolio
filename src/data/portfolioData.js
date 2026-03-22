import fakeJobImg from '../assets/fake_job_detection.jpg';
import attritionImg from '../assets/employee attrition.jpg';
import flightChurnImg from '../assets/flight churning.jpg';
import catchStarsImg from '../assets/catch the falling stars.jpg';

import cvPdf from '../assets/SAI KIRAN CV latest.pdf';
import oopCert from '../assets/OOPS in neocolab.pdf';
import dsaCert from '../assets/DSA BY LPU.pdf';
import javaCert from '../assets/Java in neo colab.pdf';
import rwdCert from '../assets/FreeCodeCamp Certificate.pdf';

export const portfolioData = {
  hero: {
    name: "B Sai Kiran",
    title: "Computer Science Student | Machine Learning Enthusiast",
    description: "I build machine learning systems that turn raw data into actionable insights.",
    typewriter: [
      "Machine Learning Enthusiast",
      "Data Analyst",
      "Problem Solver",
      "Software Developer"
    ],
    socials: {
      github: "https://github.com/saikiran162005",
      linkedin: "https://www.linkedin.com/in/contact-sai-kiran-",
      email: "mailto:saikiran162005@gmail.com",
      phone: "+91 9952033073",
      resume: cvPdf
    }
  },
  about: {
    description: "I am a Computer Science student focused on machine learning, data analysis, and problem solving. I enjoy working with real-world data to build systems that generate meaningful insights and improve decision making.",
    description2: "Through projects like fraud detection models and interactive dashboards, I aim to turn raw data into practical solutions. I focus on strong fundamentals, efficient coding, and continuous learning to keep improving as a developer.",
    interests: [
      "Machine Learning",
      "Data Analytics",
      "Software Development",
      "Problem Solving"
    ]
  },
  skills: {
    // Adding proficiency percentage for the animated bars
    programming: [
      { name: "C++", level: 85 },
      { name: "Python", level: 90 },
      { name: "Java", level: 80 },
      { name: "C", level: 75 }
    ],
    tools: [
      { name: "Google Colab", level: 95 },
      { name: "MS Excel", level: 85 },
      { name: "Power BI", level: 80 },
      { name: "MySQL", level: 75 },
      { name: "VS Code", level: 90 },
      { name: "GitHub", level: 80 }
    ],
    soft: ["Active Listening", "Team Collaboration", "Initiative Taking"]
  },
  projects: [
    {
      id: 1,
      title: "Fake Job Detection System",
      description: "Machine learning model detecting fraudulent job postings by analyzing real-world textual and categorical job data.",
      tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn"],
      link: "https://github.com/saikiran162005/Fake_Job_Detection",
      demo: "#",
      image: fakeJobImg,
      result: "97 percent accuracy.",
      date: "May 2025"
    },
    {
      id: 2,
      title: "Employee Attrition Dashboard",
      description: "Interactive HR dashboard analyzing employee attrition patterns by age, department, salary range, and job role.",
      tech: ["MS Excel", "Data Cleaning", "Pivot Tables", "Charts"],
      link: "https://github.com/saikiran162005/Employee-Attrition-Dashboard",
      demo: "#",
      image: attritionImg,
      purpose: "Identify high risk employee groups.",
      date: "Apr 2025"
    },
    {
      id: 3,
      title: "Flight Churn Prediction",
      description: "Machine learning model predicting airline customer churn building an end-to-end pipeline.",
      tech: ["Python", "Pandas", "Scikit-learn", "Matplotlib"],
      models: "Logistic Regression, KNN, Naive Bayes, SVM",
      link: "https://github.com/saikiran162005/Predictive-Analysis/blob/main/Predictive_Analysis.ipynb",
      demo: "#",
      image: flightChurnImg,
      date: "Dec 2025"
    },
    {
      id: 4,
      title: "Catch The Falling Stars Game",
      description: "Java game designed to strengthen programming logic and algorithmic thinking.",
      tech: ["Java"],
      link: "https://github.com/saikiran162005/Catch-the-falling-star",
      demo: "#",
      image: catchStarsImg,
      date: "Jun 2025 - Jul 2025"
    }
  ],
  certificates: [
    { id: 1, title: "Object Oriented Programming – Neocolab", date: "May 2024", link: oopCert },
    { id: 2, title: "Data Structures and Algorithms – CPE", date: "Apr 2025", link: dsaCert },
    { id: 3, title: "Python – HackerRank", date: "Mar 2025", link: "https://www.hackerrank.com/certificates/8d88b3cbf0ad" },
    { id: 4, title: "SQL – HackerRank", date: "Mar 2025", link: "https://www.hackerrank.com/certificates/413bd5e8494a" },
    { id: 5, title: "Java – NeoColab", date: "May 2025", link: javaCert },
    { id: 6, title: "Responsive Web Design – FreeCodeCamp", date: "Oct 2023", link: rwdCert }
  ],
  achievements: [
    {
      id: 1,
      title: "Top 10 ranking in Smart India Hackathon",
      description: "Developed a Smart Attendance Management System that automated attendance tracking using technology.",
      impact: "Reduced attendance recording time and streamlined campus monitoring.",
      date: "Mar 2025"
    }
  ],
  education: [
    {
      id: 1,
      institution: "Lovely Professional University Phagwara, Punjab",
      degree: "BTech Computer Science and Engineering",
      score: "CGPA 7.03",
      year: "2023 – Present"
    },
    {
      id: 2,
      institution: "Kendriya Vidyalaya No 1 Port Blair",
      degree: "Intermediate PCM",
      score: "80.2 percent",
      year: "Mar 2021 - May 2023"
    },
    {
      id: 3,
      institution: "Kendriya Vidyalaya No 1 Port Blair",
      degree: "Matriculation",
      score: "82.6 percent",
      year: "Mar 2020 - May 2021"
    }
  ]
};
