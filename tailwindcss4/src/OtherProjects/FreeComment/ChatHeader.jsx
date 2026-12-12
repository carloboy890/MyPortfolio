import React, { useState } from "react";
import maleProfile from "../../assets/ProjectsLogos/OtherProjectsSVG/CommentAppWallpaper/maleProfile.svg";
import femaleProfile from "../../assets/ProjectsLogos/OtherProjectsSVG/CommentAppWallpaper/femaleProfile.svg";
import LogoutBtn from "./LogoutBtn";

function ChatHeader({
  switchField,
  selectedUser,
  selectedGender,
  allMessages,
  variant,
  messageSent,
  userRegData,
  handleLogOut,
  setStatus,
  isMd,
}) {
  console.log(messageSent);

  const defaultHead = allMessages?.at(-1);

  const dataUsername =
    defaultHead?.username === "admin8080"
      ? defaultHead.conversationId
          .split("_")
          .filter((item) => item !== "admin8080")
          .join("_")
      : defaultHead?.username;

  const variants = {
    admin: {
      container: "bg-[#e3edd8]/80 h-full rounded-t-[50px] border-none",
      headImg: "h-20 w-20 rounded-full",
    },
    user: {
      container: "bg-linear-to-br from-[#d7edb9] to-[#a9d581] h-[18%]",
      headImg: "h-20 w-20 rounded-full",
    },
  };

  console.log(userRegData);

  const currentVariant = variants[variant];

  return (
    <div
      className={`flex items-center gap-3 p-5 
          ${currentVariant.container}`}
    >
      <div className="h-full flex w-full items-center justify-between">
        <div className="flex items-center h-full gap-5">
          <div className={`${currentVariant.headImg} rounded-full`}>
            <img
              src={
                (selectedGender ||
                  defaultHead?.gender ||
                  userRegData?.gender) === "Male"
                  ? maleProfile
                  : femaleProfile
              }
              className="current"
              alt="user"
            />
          </div>
          <div>
            <p className="text-xl font-bold">
              {selectedUser || dataUsername || userRegData?.username}
            </p>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-400"></span>
              <p>Online now</p>
            </div>
          </div>
        </div>
        <div className="relative h-full">
          {isMd && (
            <LogoutBtn handleLogOut={handleLogOut} setStatus={setStatus} />
          )}
        </div>
      </div>
    </div>
  );
}

export default ChatHeader;
