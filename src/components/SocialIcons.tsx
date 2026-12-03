import { FaCode, FaGithub, FaHackerrank, FaLinkedinIn } from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { useEffect } from "react";
import resumeUrl from "../assets/Saroj Sen-Resume.pdf?url";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social");
    if (!social) return;

    const cleanups: (() => void)[] = [];

    social.querySelectorAll<HTMLElement>("span").forEach((elem) => {
      const link = elem.querySelector<HTMLAnchorElement>("a");
      if (!link) return;
      const rect = elem.getBoundingClientRect();
      let mouseX = rect.width / 2;
      let mouseY = rect.height / 2;
      let currentX = 0;
      let currentY = 0;
      let frame = 0;

      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        frame = requestAnimationFrame(updatePosition);
      };

      const onMouseMove = (e: MouseEvent) => {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        mouseX = Math.max(0, Math.min(rect.width, x));
        mouseY = Math.max(0, Math.min(rect.height, y));
      };

      const onMouseLeave = () => {
        mouseX = rect.width / 2;
        mouseY = rect.height / 2;
      };

      elem.addEventListener("mousemove", onMouseMove);
      elem.addEventListener("mouseleave", onMouseLeave);
      updatePosition();
      cleanups.push(() => {
        elem.removeEventListener("mousemove", onMouseMove);
        elem.removeEventListener("mouseleave", onMouseLeave);
        cancelAnimationFrame(frame);
      });
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a
            href="https://github.com/sarojsenn"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/saroj-sen-227549318/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a
            href="https://leetcode.com/u/N0PTFqw2fH/"
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
          >
            <FaCode />
          </a>
        </span>
        <span>
          <a
            href="https://www.hackerrank.com/profile/sarojsen4952"
            target="_blank"
            rel="noreferrer"
            aria-label="HackerRank"
          >
            <FaHackerrank />
          </a>
        </span>
      </div>
      <a
        className="resume-button"
        href={resumeUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Open resume in PDF viewer"
      >
        RESUME
      </a>
    </div>
  );
};

export default SocialIcons;
