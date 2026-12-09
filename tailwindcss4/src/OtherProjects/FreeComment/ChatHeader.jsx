import React from "react";
import maleProfile from "../../assets/ProjectsLogos/OtherProjectsSVG/CommentAppWallpaper/maleProfile.svg";
import femaleProfile from "../../assets/ProjectsLogos/OtherProjectsSVG/CommentAppWallpaper/femaleProfile.svg";

function ChatHeader({ switchField, selectedUser, selectedGender }) {
  console.log(selectedGender);
  return (
    <div
      className={`flex h-[18%] items-center gap-3 p-5 
        ${switchField === "AdminLoggedIn" ? "bg-[#e3edd8]/80 h-full rounded-t-[50px] border-none" : "border-b bg-linear-to-br from-[#d7edb9] to-[#a9d581] h-[18%]"}`}
    >
      <div className="h-full flex w-full items-center justify-between">
        <div className="flex items-center h-full gap-5">
          <div className="rounded-full h-15 w-15 shrink-0 bg-green-500">
            <img
              src={selectedGender === "Male" ? maleProfile : femaleProfile}
              className="h-15 w-15 rounded-full"
              alt="user"
            />
          </div>
          <div>
            <p className="text-xl font-bold">{selectedUser}</p>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-400"></span>
              <p>Online now</p>
            </div>
          </div>
        </div>
        <div className="text-5xl">:</div>
      </div>
    </div>
  );
}

export default ChatHeader;
