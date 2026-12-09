import React from "react";
import chatAppBG from "../../assets/chatAppBG.png";
import chatAppBGVideo from "../../assets/chatAppBGVideo.mp4";

function FreeCommentBG({ children }) {
  return (
    <div className="relative h-screen w-full overflow-hidden bg-white">
      <video
        src={chatAppBGVideo}
        autoPlay
        loop
        muted
        playsInline
        poster={chatAppBG}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}

export default FreeCommentBG;
