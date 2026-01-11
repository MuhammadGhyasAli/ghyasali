import React, { useState } from 'react';

import "../css/style.css";
import "../css/intro.css";
import TextType from "./textType";
import MagneticButton from "./MagneticButton";

export default function Intro() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="introArea">
      <div
        className="hover-box textArea"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="testAbove">Hi, I’m</div>

        <TextType
          text={["Ghyas Ali Naqvi", "Expert in BootStrap", "Frontend Developer."]}
          typingSpeed={100}
          deletingSpeed={50}
          pauseDuration={1500}
          textColors={["#00FFAA", "#FFAD00", "#00BFFF"]}
          showCursor={true}
        />

        <div className="Magic">
          <MagneticButton active={isHovered}>
            <a href="#contact" className="custom-button">
              Get in touch!
            </a>
          </MagneticButton>
        </div>
      </div>

      <div className="imageArea">
        <img className="image" src="/images/work.png" alt="Ghyas Ali" />
      </div>
    </div>
  );
}
