import React from "react";
import MySkillProgress from "./MySkillProgress";
import SkillCardDesc from "./SkillCardDesc";

function MySkillBreakdown(props) {
  return (
    <div
      className="relative h-full w-full p-10 space-y-5
    max-lg:p-5 max-lg:space-y-2
    max-md:p-7
    max-sm:space-y-1"
    >
      <div
        className="flex 
      max-lg:h-[30%]"
      >
        <div className="w-[50%]">
          <div className="flex space-x-5 items-center">
            <img
              src={props.skillBtnText.logo || SkillCardDesc[0].logo}
              alt={props.skillBtnText.title || SkillCardDesc[0].title}
              className="h-[20%] w-[20%]
              max-xl:h-[25%] max-xl:w-[25%]
              max-lg:h-[30%] max-lg:w-[20%]"
            />
            <div className="">
              <div
                className="font-bold text-[1.3rem]
              max-2xl:text-[1.1rem]
              max-lg:text-[1rem]
              max-sm:text-[0.9rem]"
              >
                {props.skillBtnText.title || SkillCardDesc[0].title}
              </div>
              <div
                className="text-[0.8rem]
              max-2xl:text-[0.75rem]
              max-lg:text-[0.7rem]"
              >
                Skill Breakdown
              </div>
            </div>
          </div>
        </div>
        <div className="w-[50%] flex justify-end items-center">
          <div className="text-[0.9rem] max-2xl:text-[0.85rem]">Selected</div>
        </div>
      </div>

      <div className="h-[70%] flex flex-col justify-end">
        <div
          className="h-[30%] space-y-3
          max-xl:space-y-1
        max-lg:space-y-1"
        >
          <div
            className="flex justify-between 
          max-2xl:text-[0.9rem]
          max-lg:text-[0.8rem]
          max-sm:text-[0.7rem]"
          >
            <span>Technical Skills</span>
            <span>
              {props.skillBtnText.technical ||
                SkillCardDesc[0].skills.technical}
              %
            </span>
          </div>
          <div>
            <MySkillProgress percentage={props.skillBtnText.technical} />
          </div>
        </div>
        <div
          className="h-[30%] space-y-3
          max-xl:space-y-1
        max-lg:space-y-1"
        >
          <div
            className="flex justify-between 
          max-2xl:text-[0.9rem]
          max-lg:text-[0.8rem]
          max-sm:text-[0.7rem]"
          >
            <span>Professional Skills</span>
            <span>
              {props.skillBtnText.practical ||
                SkillCardDesc[0].skills.practical}
              %
            </span>
          </div>
          <div>
            <MySkillProgress percentage={props.skillBtnText.practical} />
          </div>
        </div>
        <div
          className="h-[30%] space-y-3
          max-xl:space-y-1
        max-lg:space-y-1"
        >
          <div
            className="flex justify-between 
          max-2xl:text-[0.9rem]
          max-lg:text-[0.8rem]
          max-sm:text-[0.7rem]"
          >
            <span>Development Skills</span>
            <span>
              {props.skillBtnText.development ||
                SkillCardDesc[0].skills.development}
              %
            </span>
          </div>
          <div>
            <MySkillProgress percentage={props.skillBtnText.development} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MySkillBreakdown;
