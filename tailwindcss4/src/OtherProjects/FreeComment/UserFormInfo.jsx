import React, { createContext } from "react";
import FreeCommentAppBtns from "./FreeCommentAppUtils/FreeCommentAppBtns";
import styles from "./FreeCommentApp.module.css";

export const SwitchContext = createContext();

function UserFormInfo({ setSwitchField, switchField }) {
  console.log(switchField);
  return (
    <div
      className={`w-[80%] h-full flex gap-2 ${switchField === "AskMe" ? "w-[90%]" : "w-[80%]"}
    max-lg:w-[70%]
    max-md:w-[50%]
    max-sm:w-[60%]`}
    >
      <button
        onClick={() => {
          setSwitchField(
            switchField === "AskMe" || switchField === "Community"
              ? FreeCommentAppBtns[3]?.text
              : "AskMe",
          );
        }}
        className={`${styles.grassGlass} w-1/2 font-bold flex gap-2 justify-center items-center
        max-md:gap-1`}
      >
        <img
          src={
            switchField === "AskMe"
              ? FreeCommentAppBtns[3]?.image
              : FreeCommentAppBtns[0]?.image
          }
          alt={
            switchField === "AskMe"
              ? FreeCommentAppBtns[3]?.text
              : FreeCommentAppBtns[0]?.text
          }
          className="h-8 w-8
          max-lg:h-7 max-lg:w-7
          max-md:h-[40%] max-md:w-[20%]"
        />
        <span
          className=" text-[1rem] font-bold
        max-2xl:text-[0.9rem] 
        max-lg:text-[0.75rem]
        max-md:text-[0.6rem]
        max-sm:text-[0.5rem]"
        >
          {switchField === "AskMe"
            ? FreeCommentAppBtns[3]?.text
            : FreeCommentAppBtns[0]?.text}
        </span>
      </button>
      <button
        onClick={() => {
          setSwitchField(
            switchField === "AskMe" || switchField === "Community"
              ? FreeCommentAppBtns[2]?.text
              : "Community",
          );
        }}
        disabled={switchField !== "AskMe"}
        className={`${styles.grassGlass} ${switchField ? "!cursor-pointer" : "!cursor-not-allowed"} w-1/2 font-bold flex gap-2 justify-center items-center cursor-pointer disabled:cursor-not-allowed! disabled:opacity-50
        max-md:gap-1`}
      >
        <img
          src={
            switchField === "AskMe"
              ? FreeCommentAppBtns[2]?.image
              : FreeCommentAppBtns[1]?.image
          }
          alt={
            switchField === "AskMe"
              ? FreeCommentAppBtns[2]?.text
              : FreeCommentAppBtns[1]?.text
          }
          className="h-7 w-8
          max-lg:h-6 max-lg:w-7
          max-md:h-[40%] max-md:w-[20%]"
        />
        <span
          className="text-[1rem] font-bold
        max-2xl:text-[0.9rem] 
        max-lg:text-[0.75rem]
        max-md:text-[0.6rem]
        max-sm:text-[0.5rem]"
        >
          {switchField === "AskMe"
            ? FreeCommentAppBtns[2]?.text
            : FreeCommentAppBtns[1]?.text}
        </span>
      </button>
      {(switchField === "AskMe" || switchField === "Community") && (
        <button
          onClick={() => {
            setSwitchField(
              switchField === "AskMe" || switchField === "Community"
                ? FreeCommentAppBtns[4]?.text
                : "Community",
            );
          }}
          className={`${styles.grassGlass} ${switchField ? "!cursor-pointer" : "!cursor-not-allowed"} w-1/2 font-bold flex gap-2 justify-center items-center
          max-md:gap-1`}
        >
          <img
            src={switchField === "AskMe" && FreeCommentAppBtns[4]?.image}
            alt={switchField === "AskMe" && FreeCommentAppBtns[4]?.text}
            className="h-6 w-7
            max-lg:h-5 max-lg:w-6
            max-md:h-[40%] max-md:w-[20%]
            "
          />
          <span
            className={`font-bold text-[1rem]
          max-2xl:text-[0.9rem] 
          max-lg:text-[0.75rem]
          max-md:text-[0.6rem]
          max-sm:text-[0.5rem]`}
          >
            {switchField === "AskMe" && FreeCommentAppBtns[4]?.text}
          </span>
        </button>
      )}
    </div>
  );
}

export default UserFormInfo;
