import React from "react";

function FreeCommentAppCard(props) {
  return (
    <div
      className="bg-white/60 rounded-4xl p-4 backdrop-blur-[2px] border border-white/40 shadow-2xl shadow-black/10 items-center flex flex-col h-full space-y-1.5 w-[30%] text-center
    max-lg:w-[27%] max-lg:rounded-3xl
    max-md:space-y-0 max-md:w-[23%] max-md:p-2
    max-sm:w-[25%] max-sm:rounded-2xl"
    >
      <div className="max-md:h-[60%]">
        <img
          src={props.image}
          alt={props.text}
          className="h-12 w-12
        max-xl:h-10 max-xl:w-10
        max-md:h-[80%] max-md:w-[90%]"
        />
      </div>
      <span
        className="font-medium leading-5
      max-2xl:leading-4.5 max-2xl:text-[0.9rem]
      max-xl:text-[0.75rem] max-xl:leading-3.5
      max-lg:leading-3.5
      max-md:text-[0.6rem] max-md:leading-2.5
      max-sm:text-[0.55rem] max-sm:leading-2"
      >
        {props.text}
      </span>
    </div>
  );
}

export default FreeCommentAppCard;
