import React from "react";
import SkillCardDesc from "../SkillCardDesc";
import TopRightArrow from "../../assets/skillsLogos/TopRightArrow.png";
import MySkillsLogos from "./MySkillsLogos";
import MySkillBreakdown from "./MySkillBreakdown";
import MySkillWebTemp from "./MySkillWebTemp";
import { motion } from "framer-motion";

function MySkillsXLBelow({
  openRandomLogos,
  skillBtnText,
  setIsIdSkill,
  setOpenSkillBtn,
}) {
  return (
    <div
      className="grid grid-cols-1 grid-rows-3 h-[89%] w-[65%] gap-3 p-8
      max-lg:mt-20
    max-md:w-[90%] max-md:mt-0
    max-sm:w-[95%] max-sm:p-5
"
    >
      <div className="flex gap-3 rounded-2xl">
        <motion.div
          className="rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 flex flex-col justify-center p-10 space-y-5
        max-lg:p-5 max-lg:w-[55%]
        max-sm:space-y-3"
          initial={{ opacity: 0, x: -200 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div
            className="text-[2.5rem] font-bold text-center
          max-2xl:text-[2.2rem]
          max-xl:text-[1.6rem]
          max-lg:text-[1.2rem]
          max-sm:text-[1.1rem]"
          >
            {skillBtnText.title || SkillCardDesc[0].title}
          </div>
          <div
            className="text-[1.1rem] leading-8 font-handlee text-center
          max-2xl:text-[0.9rem] 
          max-xl:text-[0.75rem] max-xl:leading-6
          max-lg:text-[0.65rem]
          max-sm:text-[0.6rem] max-sm:leading-4"
          >
            {skillBtnText.meaning || SkillCardDesc[0].description}
          </div>
        </motion.div>
        <motion.div
          className="grid grid-cols-2 grid-rows-2 gap-3 
        max-lg:gap-2 max-xl:w-[45%]"
          initial={{ opacity: 0, x: 200 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 flex justify-center items-center">
            <img
              src={openRandomLogos[0]}
              alt="Random Logos"
              className="h-[40%] w-[40%]
              max-xl:h-14 max-xl:w-14
              max-md:h-12 max-md:w-12
              max-sm:h-8 max-sm:w-8
              "
            />
          </div>
          <div className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 flex justify-center items-center">
            <img
              src={openRandomLogos[1]}
              alt="Random Logos"
              className="h-[40%] w-[40%]
              max-xl:h-14 max-xl:w-14
              max-md:h-12 max-md:w-12
              max-sm:h-8 max-sm:w-8
              "
            />
          </div>
          <div className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 flex justify-center items-center">
            <img
              src={openRandomLogos[2]}
              alt="Random Logos"
              className="h-[40%] w-[40%]
              max-xl:h-14 max-xl:w-14
              max-md:h-12 max-md:w-12
              max-sm:h-8 max-sm:w-8
              "
            />
          </div>
          <div className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 flex justify-center items-center">
            <img
              src={openRandomLogos[3]}
              alt="Random Logos"
              className="h-[40%] w-[40%]
              max-xl:h-14 max-xl:w-14
              max-md:h-12 max-md:w-12
              max-sm:h-8 max-sm:w-8
              "
            />
          </div>
        </motion.div>
      </div>
      <motion.div
        className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <MySkillBreakdown skillBtnText={skillBtnText} />
      </motion.div>
      <div className="flex gap-3">
        <motion.div
          className=" rounded-2xl bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 p-10
        max-2xl:space-y-4 max-2xl:p-8
        max-xl:p-5
        max-lg:p-5 max-lg:space-y-2 max-lg:w-1/2 max-lg:flex max-lg:flex-col max-lg:items-center
        max-sm:p-2"
          initial={{ opacity: 0, x: -200 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div
            className="grid h-[80%] grid-cols-3 gap-1 place-items-center
          max-lg:gap-0 max-lg:w-[90%]
        "
          >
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
          max-2xl:w-[95%]
          max-lg:w-[90%]"
          >
            <div
              className=" w-1/2 flex flex-col justify-end h-full pl-5 
            max-2xl:pl-3
            max-sm:justify-center"
            >
              <span
                className="text-gray-400 pl-1 
              max-2xl:text-[0.9rem] max-2xl:leading-4 max-2xl:pl-0
              max-lg:text-[0.7rem]
              max-sm:text-[0.55rem] max-sm:leading-2"
              >
                Most Use
              </span>
              <span
                className="text-3xl font-bold
              max-2xl:text-2xl
              max-md:text-xl
              max-sm:text-[0.9rem]"
              >
                Skills
              </span>
            </div>
            <div
              className="w-1/2 h-full flex justify-end items-center
            max-lg:pr-3"
            >
              <img
                src={TopRightArrow}
                alt="TopRightArrow"
                className="mb-2 cursor-pointer
                max-lg:w-8 h-8 max-lg:mb-0
                max-sm:w-8 max-sm:h-8"
              />
            </div>
          </div>
        </motion.div>
        <motion.div
          className=" rounded-2xl border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20
        max-lg:w-1/2"
          initial={{ opacity: 0, x: 200 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0 }}
          transition={{ duration: 0.8 }}
        >
          <MySkillWebTemp />
        </motion.div>
      </div>
    </div>
  );
}

export default MySkillsXLBelow;
