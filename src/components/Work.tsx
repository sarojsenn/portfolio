import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MdArrowOutward } from "react-icons/md";
import brainMriImage from "../assets/Project photos/Brain MRI.png";
import stockMarketImage from "../assets/Project photos/Neon Stock Market Prediction Dashboard.png";
import kmateImage from "../assets/Project photos/KMate.png";
import whatsappChatImage from "../assets/Project photos/Whatsapp Chat Analyser.png";
import whatsappAppointmentImage from "../assets/Project photos/Whatsapp Dr Appointment system.png";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Project {
  name: string;
  category: string;
  tools: string;
  description: string;
  image: string;
  demoUrl?: string;
  repositoryUrl?: string;
}

const projects: Project[] = [
  {
    name: "Brain MRI Classification",
    category: "Machine Learning · Computer Vision",
    tools:
      "Python, OpenCV, NumPy, Pandas, scikit-learn, TensorFlow, Matplotlib, Seaborn, Pillow, joblib",
    description:
      "Classifies glioma, meningioma, pituitary tumor, and no-tumor MRI scans. An engineered-feature Random Forest achieved 91.70% held-out accuracy; an experimental Purin/STP CNN achieved 82.26% on a separate validation subset. Includes precision, recall, F1-score, confusion matrices, and Grad-CAM evaluation.",
    image: brainMriImage,
  },
  {
    name: "Financial News Sentiment & NIFTY 50",
    category: "Machine Learning · Time Series",
    tools:
      "Python, Pandas, NumPy, scikit-learn, XGBoost, Matplotlib, Seaborn, Google Colab",
    description:
      "Combines financial-news sentiment and historical NIFTY 50 data to predict next-day market direction. Compares Logistic Regression, Random Forest, and XGBoost with chronological splits, a majority-class baseline, and 5-fold TimeSeriesSplit tuning.",
    image: stockMarketImage,
  },
  {
    name: "KMate",
    category: "Student Platform · Full Stack",
    tools:
      "React, Tailwind CSS, React Context API, Supabase, PostgreSQL, Vite",
    description:
      "A student-built KIIT hub for section swapping, class timetables, and unofficial section groups. Includes perfect and partial swap matching, requires no login, and is free to use.",
    image: kmateImage,
    demoUrl: "https://section-swapping-zdyj.vercel.app/",
    repositoryUrl: "https://github.com/sarojsenn/section-swapping",
  },
  {
    name: "WhatsApp Chat Analyser",
    category: "Data Analytics · Dashboard",
    tools: "Python, Streamlit, Pandas, Matplotlib, Seaborn, wordcloud",
    description:
      "A Streamlit dashboard for WhatsApp chat exports, with activity timelines, user statistics, emoji analysis, and word-frequency visualizations.",
    image: whatsappChatImage,
  },
  {
    name: "WhatsApp Doctor Appointment System",
    category: "Agentic AI · Workflow Automation",
    tools:
      "n8n, WhatsApp API, Google Gemini, Simple Memory, Google Sheets, MongoDB",
    description:
      "An n8n-powered WhatsApp appointment workflow using Gemini and Simple Memory for conversations, with patient records tracked in Google Sheets. Switched from MongoDB-backed memory after troubleshooting connection and memory issues.",
    image: whatsappAppointmentImage,
  },
];

const Work = () => {
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 1025px)", () => {
      const workContainer =
        document.querySelector<HTMLElement>(".work-container");
      const workFlex = document.querySelector<HTMLElement>(".work-flex");
      const boxes = document.querySelectorAll<HTMLElement>(".work-box");
      if (!workContainer || !workFlex || boxes.length === 0) return;

      const getTranslateX = () => {
        const lastBox = boxes[boxes.length - 1];
        const currentX =
          parseFloat(String(gsap.getProperty(workFlex, "x"))) || 0;
        const trackLeft = workFlex.getBoundingClientRect().left - currentX;
        const lastBoxRight =
          trackLeft + lastBox.offsetLeft + lastBox.offsetWidth;
        const overflow =
          lastBoxRight - workContainer.getBoundingClientRect().right;
        return Math.max(0, overflow);
      };

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${getTranslateX()}`,
          scrub: true,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          id: "work",
        },
      });

      const scrollDuration = boxes.length;
      timeline.to(workFlex, {
        x: () => -getTranslateX(),
        ease: "none",
        duration: scrollDuration,
      });
      boxes.forEach((box, index) => {
        timeline.fromTo(
          box,
          {
            rotationY: 14,
            transformPerspective: 1200,
            immediateRender: false,
          },
          { rotationY: -14, ease: "none", duration: 1 },
          index * ((scrollDuration - 1) / (boxes.length - 1))
        );
      });

      let refreshFrame = 0;
      const resizeObserver = new ResizeObserver(() => {
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      resizeObserver.observe(workContainer);
      resizeObserver.observe(workFlex);
      boxes.forEach((box) => resizeObserver.observe(box));

      return () => {
        resizeObserver.disconnect();
        cancelAnimationFrame(refreshFrame);
      };
    });

    return () => {
      media.revert();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.name}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools</h4>
                <p>{project.tools}</p>
                <p>{project.description}</p>
                {(project.demoUrl || project.repositoryUrl) && (
                  <div className="work-project-links">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live demo <MdArrowOutward />
                      </a>
                    )}
                    {project.repositoryUrl && (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub repository <MdArrowOutward />
                      </a>
                    )}
                  </div>
                )}
              </div>
              <WorkImage
                image={project.image}
                alt={`${project.name} project preview`}
                link={project.demoUrl}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
