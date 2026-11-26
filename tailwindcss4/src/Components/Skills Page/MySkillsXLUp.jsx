import React from "react";
import SkillCardDesc from "../SkillCardDesc";
import MySkillsLogos from "./MySkillsLogos";
import TopRightArrow from "../../assets/skillsLogos/TopRightArrow.png";
import MySkillBreakdown from "./MySkillBreakdown";
import MySkillWebTemp from "./MySkillWebTemp";
import { motion } from "framer-motion";

function MySkillsXLUp({
  skillBtnText,
  openRandomLogos,
  setIsIdSkill,
  setOpenSkillBtn,
}) {
  return (
    <div
      className="h-[90%] w-[90%] grid grid-cols-4 grid-rows-2 gap-3 p-10 
       max-2xl:h-[80%] 
       max-xl:p-3 max-xl:h-[70%] max-xl:w-[95%] 
       max-lg:p-0 max-lg:gap-2 max-lg:h-[65%]
       max-md:grid-cols-3 max-md:grid-rows-2 mt-15"
    >
      <motion.div
        className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 flex flex-col justify-center p-10 space-y-5
        max-lg:p-5"
        initial={{ opacity: 0, x: -200 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div
          className="text-[2.5rem] font-bold text-center
          max-2xl:text-[2.2rem]
          max-xl:text-[1.6rem]
          max-lg:text-[1.2rem]"
        >
          {skillBtnText.title || SkillCardDesc[0].title}
        </div>
        <div
          className="text-[1.1rem] leading-8 font-handlee text-center
          max-2xl:text-[0.9rem] 
          max-xl:text-[0.75rem] max-xl:leading-6
          max-lg:text-[0.65rem]"
        >
          {skillBtnText.meaning || SkillCardDesc[0].description}
        </div>
      </motion.div>
      <motion.div
        className="grid grid-cols-2 grid-rows-2 gap-3 
        max-lg:gap-2"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <div className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 flex justify-center items-center">
          <img
            src={openRandomLogos[0]}
            alt="Random Logos"
            className="h-[40%] w-[40%]
              max-lg:h-[30%] max-lg:w-[40%]"
          />
        </div>
        <div className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 flex justify-center items-center">
          <img
            src={openRandomLogos[1]}
            alt="Random Logos"
            className="h-[40%] w-[40%]
              max-lg:h-[30%] max-lg:w-[40%]"
          />
        </div>
        <div className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 flex justify-center items-center">
          <img
            src={openRandomLogos[2]}
            alt="Random Logos"
            className="h-[40%] w-[40%]
              max-lg:h-[30%] max-lg:w-[40%]"
          />
        </div>
        <div className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 flex justify-center items-center">
          <img
            src={openRandomLogos[3]}
            alt="Random Logos"
            className="h-[40%] w-[40%]
              max-lg:h-[30%] max-lg:w-[40%]"
          />
        </div>
      </motion.div>
      <motion.div
        className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 col-span-2 text-cyan-500 text-7xl font-bold p-10 leading-22
        max-2xl:text-[2.8rem]
        max-lg:text-[2rem] max-lg:leading-15
        max-md:hidden"
        initial={{ opacity: 0, y: -200 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0 }}
        transition={{ duration: 0.8 }}
      >
        Building Skills For Future.
      </motion.div>
      <motion.div
        className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 p-10
        max-2xl:space-y-4 max-2xl:p-8
        max-xl:p-5 max-xl:space-y-1
        max-lg:p-3 max-lg:space-y-0"
        initial={{ opacity: 0, y: 200 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="grid h-[80%] grid-cols-3 gap-1 place-items-center">
          {SkillCardDesc.filter((item) => item.id <= 9).map((item) => {
            return (
              <MySkillsLogos
                key={item.id}
                logo={item.logo}
                id={item.id}
                title={item.title}
                setIsIdSkill={setIsIdSkill}
                setOpenSkillBtn={setOpenSkillBtn}
              />
            );
          })}
        </div>
        <div
          className="h-[20%] w-[91%] flex
          max-2xl:w-[95%]"
        >
          <div
            className=" w-1/2 flex flex-col justify-end h-full pl-5 
            max-2xl:pl-3"
          >
            <span
              className="text-gray-400 pl-1 
              max-2xl:text-[0.9rem] max-2xl:leading-4 max-2xl:pl-0
              max-lg:text-[0.7rem]"
            >
              Most Use
            </span>
            <span
              className="text-3xl font-bold
              max-2xl:text-2xl"
            >
              Skills
            </span>
          </div>
          <div className=" w-1/2 h-full flex justify-end items-end">
            <img
              src={TopRightArrow}
              alt="TopRightArrow"
              className="mb-2 cursor-pointer w-[30%] h-[70%]
                max-xl:w-[37%] max-lg:h-[50%]"
            />
          </div>
        </div>
      </motion.div>
      <motion.div
        className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 col-span-2"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <MySkillBreakdown skillBtnText={skillBtnText} />
      </motion.div>
      <motion.div
        className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20"
        initial={{ opacity: 0, x: 200 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0 }}
        transition={{ duration: 0.8 }}
      >
        <MySkillWebTemp />
      </motion.div>
    </div>
  );
}

export default MySkillsXLUp;
