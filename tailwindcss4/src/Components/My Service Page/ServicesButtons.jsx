import React from "react";

function ServicesButtons(props) {
  return (
    <div
      onClick={() => {
        props.setOpenServiceBtn(true);
        props.setIsId(props.id);
      }}
      className="p-3 flex relative overflow-hidden rounded-2xl border cursor-pointer border-white/20 bg-white/10 backdrop-blur-xl shadow-lg shadow-black/20 flex-col w-[15%] h-full justify-center space-y-2 transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.04]  hover:bg-white/20 hover:border-white/40 hover:shadow-xl hover:shadow-cyan-400/20 active:scale-[0.97] active:translate-y-0
      max-lg:p-2 max-lg:w-[16%] max-lg:space-y-1
      max-sm:shrink-0 max-sm:w-[20%] max-sm:h-20"
    >
      <div
        className="flex justify-center h-[70%]
      max-sm:h-[50%]"
      >
        <img src={props.logo} alt={props.title} className="w-[60%]" />
      </div>
      <div
        className="flex justify-center h-[30%] text-[clamp(0.5rem,0.7vw,1rem)] 
      max-md:text-[0.6rem]
      max-sm:text-[0.51rem]"
      >
        {props.title}
      </div>
    </div>
  );
}

export default ServicesButtons;
