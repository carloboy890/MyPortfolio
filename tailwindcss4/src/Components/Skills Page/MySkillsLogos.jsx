import React from "react";

function MySkillsLogos(props) {
  return (
    <div
      className="h-12 w-12 cursor-pointer hover:scale-[120%] ease-in-out duration-300
      max-2xl:h-[60%] max-2xl:w-[60%]
      max-lg:h-8 max-lg:w-8
      max-sm:h-6.5 max-sm:w-6.5"
      onClick={() => {
        props.setIsIdSkill(props.id);
        props.setOpenSkillBtn(true);
      }}
    >
      <img src={props.logo} alt={props.title} className="h-full w-full" />
    </div>
  );
}

export default MySkillsLogos;
