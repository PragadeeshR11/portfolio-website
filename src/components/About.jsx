import { LuLink } from "react-icons/lu";
import { useRef } from "react";
import useActiveNav from "../hooks/useActiveNav";
import useReveal from "../hooks/useReveal";
import { socials } from "../../Socials";

export default function About() {
  const secRef = useRef();
  useActiveNav(secRef, "about", 0.5);
  const isVisible = useReveal(secRef);

  return (
    <section
      id="about"
      ref={secRef}
      className={`portfolio flex flex-col lg:flex-row gap-6 lg:gap-0 mb-0 lg:mb-12 scroll-mt-24 sm:scroll-mt-28 transition-all duration-700 ease-in
      ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
    >
      <div className="leftPanel w-full lg:basis-3/4 ">
        <div className="max-w-3xl">
          <span className="subtleAccent text-sm font-light tracking-wider">
            A little about me
          </span>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-light whitespace-pre-line break-words">
            Hi, I'm Pragadeesh, a React.js Developer with 3.5 years of
            experience building and enhancing enterprise web applications with a
            strong focus on modern frontend engineering.
            <br />
            <br />
            Experienced in delivering scalable, maintainable, and user-centric
            solutions across the full SDLC, collaborating with cross-functional
            teams, taking ownership of frontend features, and contributing to
            reliable, high-quality enterprise applications.
            <br />
            <br />
            Passionate about building clean, maintainable, and high-performance
            web applications. Currently seeking Frontend Developer and React.js
            Developer opportunities.
          </p>
          <br />
          <p className="subtleAccent tracking-wide text-sm sm:text-base break-words">
            React.js • JavaScript (ES6+) • TypeScript • Next.js • Redux Toolkit
            • Context API • React Router • Tailwind CSS • HTML5 • CSS3 • REST
            APIs • Performance Optimization • Responsive Design • Accessibility
            (WCAG/ARIA) • Jest • React Testing Library • CI/CD • Git • Agile
            Scrum
          </p>
        </div>
      </div>
      <div className="rightPanel w-full lg:max-w-64 mx-auto lg:mx-10 mt-8 lg:mt-4 p-6 rounded-4xl bg-[linear-gradient(135deg,rgba(50,50,50,0.12),rgba(15,15,15,0.04))] ">
        <div className="flex flex-col gap-8 lg:gap-14">
          <div className="flex flex-col gap-1.5">
            {socials.map((social) => {
              if (social.id != 4) {
                return (
                  <a
                    key={social.id}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="socials"
                  >
                    <LuLink className="inline-block text-sm mx-1.5" />{" "}
                    {social.name}
                  </a>
                );
              }
            })}
          </div>
          <p className="font-light text-base text-muted">
            Email <br />
            <a
              href="mailto:r.pragadeesh11@gmail.com"
              className="socials text-gray-300"
            >
              r.pragadeesh11@gmail.com
            </a>
          </p>
          <p className="text-muted font-light text-base">
            Experience
            <br />
            <span className="text-gray-300">Software Engineer</span>
            <br />
            <span className="text-gray-300">Cognizant [3.5 year]</span>
          </p>
          <p className="text-muted font-light text-base">
            Location
            <br />
            <span className="text-gray-300">
              Bengaluru / Open to Relocation
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
