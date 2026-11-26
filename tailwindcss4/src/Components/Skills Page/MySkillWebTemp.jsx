import React, { useState, useEffect } from "react";
import SkillWebTemp from "./MySkillWebTempDesc";
import TopRightArrow from "../../assets/skillsLogos/TopRightArrow.png";

function MySkillWebTemp() {
  const [openRandomImg, setOpenRandomImg] = useState([]);

  function randomWebTemp() {
    const tempImg = SkillWebTemp.map((items) => items.image);
    const randomIndex = Math.floor(Math.random() * tempImg.length);
    const randomTempImg = tempImg[randomIndex];

    setOpenRandomImg(randomTempImg);
  }

  useEffect(() => {
    const replaceImg = setInterval(() => {
      randomWebTemp();
    }, 5000);

    return () => clearInterval(replaceImg);
  }, []);

  return (
    <div
      className="h-full w-full flex-col flex justify-center items-center space-y-5 p-5
    max-lg:p-3 max-lg:space-y-2"
    >
      <div
        className="rounded-3xl h-[70%] w-[70%]
        max-xl:w-[80%]
      max-lg:w-[80%]
      max-md:w-[70%]
      max-sm:w-[90%]"
      >
        <img src={openRandomImg} alt="" className="h-full w-full rounded-3xl" />
      </div>
      <div className="h-[20%] w-[70%] flex items-center">
        <div
          className="flex w-1/2 flex-col space-y-1
        max-sm:space-y-0"
        >
          <span
            className="text-[1.1rem] text-gray-400 w-1/2 
          max-2xl:text-[1rem]
          max-lg:text-[0.8rem]
          max-sm:text-[0.6rem]"
          >
            Hobbies
          </span>
          <span
            className="font-bold
          max-2xl:text-[0.8rem]
          max-lg:text-[0.65rem]
          max-sm:text-[0.5rem]"
          >
            TEMPLATE ART
          </span>
        </div>
        <div className="flex h-full items-center justify-end w-1/2">
          <img
            src={TopRightArrow}
            alt="Top Right Arrow"
            className="w-[35%] h-[70%] cursor-pointer z-30
            max-2xl:w-[40%]
            max-xl:w-[45%]
            max-lg:w-8 max-lg:h-8
            max-sm:w-8 max-sm:h-8
            "
          />
        </div>
      </div>
    </div>
  );
}

export default MySkillWebTemp;
