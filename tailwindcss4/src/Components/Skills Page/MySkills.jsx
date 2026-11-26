import React, { useState, useEffect } from "react";
import MySkillsLogos from "./MySkillsLogos";
import SkillCardDesc from "../SkillCardDesc";
import MySkillBreakdown from "./MySkillBreakdown";
import MySkillWebTemp from "./MySkillWebTemp";
import TopRightArrow from "../../assets/skillsLogos/TopRightArrow.png";
import MySkillsXLUp from "./MySkillsXLUp";
import MySkillsXLBelow from "./MySkillsXLBelow";
import MySkillGDStyle from "./MySkillGDStyle";

function MySkills({ isXLBelow }) {
  const [isIdSkill, setIsIdSkill] = useState(0);
  const [openSkillBtn, setOpenSkillBtn] = useState(false);
  const [skillBtnText, setSkillBtnText] = useState({
    logo: "",
    title: "",
    meaning: "",
    technical: "",
    practical: "",
    development: "",
  });
  const [openRandomLogos, setOpenRandomLogos] = useState([]);

  function zoomSkillProgress() {
    const setId = SkillCardDesc.find((items) => isIdSkill === items.id);

    if (openSkillBtn && setId) {
      setSkillBtnText({
        logo: setId.logo,
        title: setId.title,
        meaning: setId.description,
        technical: setId.skills.technical,
        practical: setId.skills.practical,
        development: setId.skills.development,
      });
    }
  }
  useEffect(() => {
    zoomSkillProgress();
  }, [isIdSkill, openSkillBtn]);

  function random4Skills() {
    const logos = SkillCardDesc.map((items) => items.logo);
    const randomLogos = [...logos].sort(() => Math.random() - 0.5).slice(0, 4);

    setOpenRandomLogos(randomLogos);
  }

  useEffect(() => {
    random4Skills();

    if (openSkillBtn === true) {
      return;
    }

    const timedRandom = setInterval(() => {
      random4Skills();
    }, 10000);

    return () => clearInterval(timedRandom);
  }, []);

  console.log("isXLBelow:", isXLBelow);

  return (
    <div
      className="h-full w-full flex justify-center items-center
    max-lg:items-center"
    >
      {/*Gradient Style*/}
      <MySkillGDStyle />

      {isXLBelow ? (
        <MySkillsXLBelow
          openRandomLogos={openRandomLogos}
          skillBtnText={skillBtnText}
          setIsIdSkill={setIsIdSkill}
          setOpenSkillBtn={setOpenSkillBtn}
        />
      ) : (
        <MySkillsXLUp
          skillBtnText={skillBtnText}
          openRandomLogos={openRandomLogos}
          setIsIdSkill={setIsIdSkill}
          setOpenSkillBtn={setOpenSkillBtn}
        />
      )}
    </div>
  );
}

export default MySkills;
