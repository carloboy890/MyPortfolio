import React from "react";
import happyEmoji from "../../assets/ProjectsLogos/OtherProjectsSVG/CommentAppWallpaper/Emojis/happyEmoji.png";
import { FaPaperPlane } from "react-icons/fa";

function ChatForm({
  setShowEmojis,
  chatText,
  passedUsername,
  passedAdminUsername,
  setMessageSent,
  setChatText,
  switchField,
  selectedUser,
  setErrorMess,
  scrollToBottom,
  variant,
}) {
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!chatText.trim()) return;

    const currentMessage = chatText;

    const tempMessage = {
      _id: `temp-${Date.now()}`,
      text: currentMessage,
      username: passedUsername || passedAdminUsername,
      role: passedAdminUsername ? "admin" : "user",
      createdAt: new Date().toISOString(),
    };

    // Show immediately
    setMessageSent((prev) => {
      console.log("PREV:", prev);
      console.log("TEMP:", tempMessage);

      return [...prev, tempMessage];
    });

    requestAnimationFrame(() => {
      scrollToBottom();
    });

    // Clear input immediately
    setChatText("");

    console.log(selectedUser);
    console.log(passedUsername);

    try {
      if (
        switchField === "AskMe" ||
        switchField === "Registered" ||
        switchField === "LoggedIn" ||
        switchField === "AdminLoggedIn"
      ) {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/AskMe-Messages`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              chatText,
              passedUsername,
              passedAdminUsername,
              selectedUser,
            }),
          },
        );

        const data = await response.json();
        console.log(data.message);

        if (data.code === "MESSAGE_FAIL") {
          setErrorMess(data.message);
        }

        if (data.code === "MESSAGE_SENT") {
          setTimeout(() => {
            scrollToBottom();
          }, 100);
        }
      }
      setChatText("");
    } catch (err) {
      console.error("Error connecting to the server:", err);
    }
  };

  const variants = {
    admin: "rounded-b-[50px] h-full bg-[#e3edd8]/80",
    user: "bg-[#e3edd8]/80 h-[20%]",
  };

  console.log(switchField);

  return (
    <div
      className={`flex items-center justify-center gap-3 p-4 bg-[#e3edd8]/80 border-green-20
            ${variants[variant]}`}
    >
      {/* <div onClick={() => setShowEmojis((val) => !val)} className="">
        <img
          src={happyEmoji}
          alt=":)"
          className="h-12 w-12 hover:scale-110 cursor-pointer ease-in-out duration-200 
                        max-lg:hidden
                        max-md:hidden"
        />
      </div> */}
      <form
        onSubmit={handleSubmit}
        className="flex h-12 justify-between w-[75%] max-lg:h-9.5 space-x-0.5
                      max-lg:w-[90%]"
      >
        <input
          type="text"
          value={chatText}
          className="flex-1 min-w-0 px-5 py-3 rounded-full bg-white/80 border border-[#b5ce9d]  text-green-950 placeholder:text-green-800/50 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-300/40 transition-all duration-300"
          onChange={(e) => setChatText(e.target.value.slice(0, 150))}
        />
        <button
          type="submit"
          className="w-12 h-12 shrink-0 rounded-full bg-linear-to-br from-[#a8d875] to-[#559637] border border-[#bce49a]  text-white flex items-center justify-center cursor-pointer transition-all duration-200 hover:brightness-105 active:scale-90"
        >
          <FaPaperPlane />
        </button>
      </form>
    </div>
  );
}

export default ChatForm;
