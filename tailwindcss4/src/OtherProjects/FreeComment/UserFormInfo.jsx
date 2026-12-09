import React, { createContext } from "react";
import askMeLogo from "../../assets/ProjectsLogos/OtherProjectsSVG/CommentAppWallpaper/askMeLogo.svg";
import communityLogoBlock from "../../assets/ProjectsLogos/OtherProjectsSVG/CommentAppWallpaper/communityLogoBlock.svg";
import FreeCommentAppBtn from "./FreeCommentAppBtn";
import FreeCommentAppBtns from "./FreeCommentAppUtils/FreeCommentAppBtns";
import styles from "./FreeCommentApp.module.css";

export const SwitchContext = createContext();

function UserFormInfo({ setOpenUserInfo, setSwitchField, switchField }) {
  console.log(switchField);
  return (
    <div className="w-[80%] h-full flex gap-2">
      <button
        onClick={() => {
          setSwitchField(
            switchField === "AskMe" || switchField === "Community"
              ? FreeCommentAppBtns[3].text
              : "AskMe",
          );
        }}
        className={`${styles.grassGlass} w-1/2 font-bold flex gap-2 justify-center items-center`}
      >
        <img
          src={
            switchField === "AskMe"
              ? FreeCommentAppBtns[3].image
              : FreeCommentAppBtns[0].image
          }
          alt={
            switchField === "AskMe"
              ? FreeCommentAppBtns[3].text
              : FreeCommentAppBtns[0].text
          }
          className="h-8 w-8"
        />
        <span className=" text-[1rem] font-bold ">
          {switchField === "AskMe"
            ? FreeCommentAppBtns[3].text
            : FreeCommentAppBtns[0].text}
        </span>
      </button>
      <button
        onClick={() => {
          setSwitchField(
            switchField === "AskMe" || switchField === "Community"
              ? FreeCommentAppBtns[2].text
              : "Community",
          );
        }}
        className={`${styles.grassGlass} ${switchField ? "!cursor-pointer" : "!cursor-not-allowed"} w-1/2 font-bold flex gap-2 justify-center items-center`}
      >
        <img
          src={
            switchField === "AskMe"
              ? FreeCommentAppBtns[2].image
              : FreeCommentAppBtns[1].image
          }
          alt={
            switchField === "AskMe"
              ? FreeCommentAppBtns[2].text
              : FreeCommentAppBtns[1].text
          }
          className="h-7 w-8"
        />
        <span className=" text-[1rem] font-bold ">
          {switchField === "AskMe"
            ? FreeCommentAppBtns[2].text
            : FreeCommentAppBtns[1].text}
        </span>
      </button>
      {(switchField === "AskMe" || switchField === "Community") && (
        <button
          onClick={() => {
            setSwitchField(
              switchField === "AskMe" || switchField === "Community"
                ? FreeCommentAppBtns[4].text
                : "Community",
            );
          }}
          className={`${styles.grassGlass} ${switchField ? "!cursor-pointer" : "!cursor-not-allowed"} w-1/2 font-bold flex gap-2 justify-center items-center`}
        >
          <img
            src={switchField === "AskMe" && FreeCommentAppBtns[4].image}
            alt={switchField === "AskMe" && FreeCommentAppBtns[4].text}
            className="h-6 w-7"
          />
          <span className=" text-[1rem] font-bold ">
            {switchField === "AskMe" && FreeCommentAppBtns[4].text}
          </span>
        </button>
      )}
    </div>
  );
}

export default UserFormInfo;
