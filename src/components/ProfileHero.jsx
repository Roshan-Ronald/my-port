import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaReact,
  FaNodeJs,
  FaWordpress,
  FaGithub,
} from "react-icons/fa";
import { SiTailwindcss, SiJavascript, SiMysql, SiExpress } from "react-icons/si";

export default function ProfileHero() {
  const drops = [
    { icon: <FaHtml5 />, left: "8%", size: 46, delay: "0s", dur: "10s", drift: "20px" },
    { icon: <FaCss3Alt />, left: "18%", size: 40, delay: "0.8s", dur: "9s", drift: "-30px" },
    { icon: <SiTailwindcss />, left: "28%", size: 44, delay: "1.6s", dur: "12s", drift: "40px" },
    { icon: <FaBootstrap />, left: "38%", size: 42, delay: "2.2s", dur: "8.6s", drift: "-20px" },
    { icon: <SiJavascript />, left: "48%", size: 48, delay: "0.4s", dur: "11s", drift: "60px" },
    { icon: <FaReact />, left: "58%", size: 50, delay: "1.1s", dur: "9.8s", drift: "-50px" },
    { icon: <FaNodeJs />, left: "68%", size: 44, delay: "2.8s", dur: "13s", drift: "30px" },
    { icon: <SiExpress />, left: "78%", size: 40, delay: "3.4s", dur: "10.2s", drift: "-40px" },
    { icon: <FaWordpress />, left: "14%", size: 42, delay: "4s", dur: "11.6s", drift: "25px" },
    { icon: <SiMysql />, left: "64%", size: 44, delay: "4.6s", dur: "10.8s", drift: "-35px" },
    { icon: <FaGithub />, left: "86%", size: 40, delay: "5.2s", dur: "9.9s", drift: "45px" },
  ];

  return (
    <section className="relative w-full min-h-screen bg-[#f6f6f6] overflow-hidden">
      <div className="hidden md:block absolute right-0 top-0 w-1/2 h-full overflow-hidden">
        <div className="absolute inset-0 bg-yellow-400 rounded-bl-[200px]" />
        <img
          src="/images/image.png"
          alt="profile"
          className="absolute bottom-0 right-0 w-[75%] object-contain pointer-events-none z-30"
        />
      </div>

      <div className="md:hidden w-full h-[520px] bg-yellow-400 rounded-b-[120px] relative overflow-hidden">
        <img
          src="/images/image.png"
          alt="profile"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[100%] object-contain pointer-events-none z-30"
        />
      </div>

      <div className="absolute right-0 top-0 w-1/2 h-full z-10 pointer-events-none">
        <div className="relative w-full h-full overflow-hidden">
          {drops.map((d, i) => (
            <div
              key={i}
              className={`fall-item fall-${i + 1}`}
              style={{
                left: d.left,
                width: d.size,
                height: d.size,
                animationDelay: d.delay,
                animationDuration: d.dur,
                ["--drift"]: d.drift,
              }}
            >
              <div style={{ fontSize: d.size * 0.55 }}>{d.icon}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-40 w-full max-w-6xl mx-auto px-6 md:px-12 py-16 flex flex-col md:flex-row items-start">
        <div className="w-full md:w-1/2 text-center md:text-left mt-6 md:mt-28">
          <p className="text-yellow-600 font-semibold mb-3">Frontend Developer</p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-gray-900">
            Hello, I'm <br /> SAHAYA ROSHAN RONALD
          </h1>
          <p className="text-gray-600 mt-4 mb-8 max-w-md mx-auto md:mx-0">
            Frontend Developer | MERN Stack Developer | UI Developer | Building modern and responsive web apps
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <a href="#portfolio" className="bg-yellow-500 text-black px-6 py-2 rounded-md font-medium hover:bg-yellow-600">
              Projects
            </a>
            <a href="https://www.linkedin.com/in/roshan-u" target="_blank" rel="noreferrer" className="border border-gray-900 px-6 py-2 rounded-md font-medium bg-gray-500 hover:bg-gray-100">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .fall-item {
          position: absolute;
          top: -8%;
          transform: translateY(0) translateX(0) rotate(0deg);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.98;
          will-change: transform, opacity;
          pointer-events: none;
          z-index: 10;
        }

        .fall-item > div {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          background: rgba(255,255,255,0.95);
          border-radius: 10px;
          box-shadow: 0 8px 24px rgba(16,24,40,0.12);
          color: #111827;
        }

        @keyframes snowfall {
          0% {
            transform: translateY(-12vh) translateX(0) rotate(0deg) scale(1);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) translateX(var(--drift)) rotate(360deg) scale(0.95);
            opacity: 0.9;
          }
        }

        .fall-item {
          animation-name: snowfall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        .fall-1 { animation-duration: 10s; animation-delay: 0s; }
        .fall-2 { animation-duration: 9s; animation-delay: 0.8s; }
        .fall-3 { animation-duration: 12s; animation-delay: 1.6s; }
        .fall-4 { animation-duration: 8.6s; animation-delay: 2.2s; }
        .fall-5 { animation-duration: 11s; animation-delay: 0.4s; }
        .fall-6 { animation-duration: 9.8s; animation-delay: 1.1s; }
        .fall-7 { animation-duration: 13s; animation-delay: 2.8s; }
        .fall-8 { animation-duration: 10.2s; animation-delay: 3.4s; }
        .fall-9 { animation-duration: 11.6s; animation-delay: 4s; }
        .fall-10 { animation-duration: 10.8s; animation-delay: 4.6s; }
        .fall-11 { animation-duration: 9.9s; animation-delay: 5.2s; }

        @media (max-width: 1280px) {
          .fall-item { opacity: 0.95; }
          .fall-item > div { width: 44px; height: 44px; font-size: 18px; border-radius: 8px; }
        }

        @media (max-width: 900px) {
          .fall-item { display: block; }
          .fall-item > div { width: 36px; height: 36px; font-size: 16px; border-radius: 8px; box-shadow: 0 6px 18px rgba(16,24,40,0.10); }
          .fall-item { z-index: 5; }
          .fall-item:nth-child(n) { animation-duration: calc(var(--dur, 10s) * 1.05); }
        }

        @media (max-width: 640px) {
          .fall-item { display: block; }
          .fall-item > div { width: 28px; height: 28px; font-size: 14px; border-radius: 6px; }
        }

        @media (max-width: 420px) {
          .fall-item { display: none; }
        }
      `}</style>
    </section>
  );
}
