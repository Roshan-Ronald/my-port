import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#F6F7FC] relative overflow-hidden pt-16 pb-20">

      <p className="text-center text-sm text-gray-500 mb-10">
        © {new Date().getFullYear()} Sahaya Roshan Ronald
      </p>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 320"
          className="w-full h-[180px]"
          preserveAspectRatio="none"
        >
          <path
            fill="#fbc02d"
            d="M0,256L60,240C120,224,240,192,360,165.3C480,139,600,117,720,128C840,139,960,181,1080,186.7C1200,192,1320,160,1380,144L1440,128L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          ></path>
        </svg>
      </div>
    </footer>
  );
}
