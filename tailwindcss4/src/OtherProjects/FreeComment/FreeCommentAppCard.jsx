import React from "react";

function FreeCommentAppCard(props) {
  return (
    <div
      className="bg-white/60 rounded-4xl p-4 backdrop-blur-[2px] border border-white/40 shadow-2xl shadow-black/10 items-center flex flex-col h-full space-y-1.5 w-[30%] text-center
    max-lg:w-[27%] max-lg:rounded-3xl
    max-md:space-y-0 max-md:w-[27%] max-md:p-2"
    >
      <div className=" max-md:h-[60%]">
        <img
          src={props.image}
          alt={props.text}
          className="h-12 w-12
        max-lg:h-10 max-lg:w-10
        max-md:h-[80%] max-md:w-[90%]"
        />
      </div>
      <span
        className="font-medium leading-5
      max-2xl:leading-4.5 max-2xl:text-[0.9rem]
      max-lg:text-[0.65rem] max-lg:leading-3.5
      max-md:text-[0.55rem] max-md:leading-2.5"
      >
        {props.text}
      </span>
    </div>
  );
}

export default FreeCommentAppCard;
