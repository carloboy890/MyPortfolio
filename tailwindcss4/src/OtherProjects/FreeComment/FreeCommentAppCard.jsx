import React from "react";

function FreeCommentAppCard(props) {
  return (
    <div className="bg-white/60 rounded-4xl p-5 backdrop-blur-[2px] border border-white/40 shadow-2xl shadow-black/10 items-center flex flex-col h-full space-y-1.5 w-[30%] text-center">
      <div>
        <img src={props.image} alt={props.text} className="h-12 w-12" />
      </div>
      <span className="font-medium leading-5">{props.text}</span>
    </div>
  );
}

export default FreeCommentAppCard;
