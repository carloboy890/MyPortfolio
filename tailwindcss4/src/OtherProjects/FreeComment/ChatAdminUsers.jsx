import React, { useEffect, useState } from "react";
import maleProfile from "../../assets/ProjectsLogos/OtherProjectsSVG/CommentAppWallpaper/maleProfile.svg";
import femaleProfile from "../../assets/ProjectsLogos/OtherProjectsSVG/CommentAppWallpaper/femaleProfile.svg";
import axios from "axios";

function ChatAdminUsers({
  allMessages,
  setPassUserInfo,
  setSelectedUser,
  readCounts,
  setReadCounts,
  scrollToBottom,
  setSelectedGender,
}) {
  const [isCountTrue, setIsCountTrue] = useState("");
  const [isLg, setIsLg] = useState(false);
  const [isSm, setIsSm] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width <= 1) return;

      setIsLg(width > 1024);
      setIsSm(width > 640);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const users = [
    ...new Map(
      allMessages
        .filter((msg) => msg && msg.username !== "admin8080")
        .map((msg) => [
          msg.username,
          { username: msg?.username, gender: msg?.gender },
        ]),
    ).values(),
  ].sort((a, b) => {
    const aMessages = allMessages.filter(
      (msg) =>
        msg.conversationId === [a.username, "admin8080"].sort().join("_"),
    );

    const bMessages = allMessages.filter(
      (msg) =>
        msg.conversationId === [b.username, "admin8080"].sort().join("_"),
    );

    const aLatest = aMessages[aMessages.length - 1]?.createdAt || 0;

    const bLatest = bMessages[bMessages.length - 1]?.createdAt || 0;

    return new Date(bLatest) - new Date(aLatest);
  });

  // END OF SORTING

  async function handleUserClick(user) {
    const conversationId = [user.username, "admin8080"].sort().join("_");

    const conversation = allMessages.filter(
      (msg) => msg.conversationId === conversationId,
    );
    const onlyUserMessages = conversation.filter(
      (msg) => msg.username === user.username,
    );

    setSelectedUser(user.username);
    setPassUserInfo(conversation);

    const messageCount = onlyUserMessages.length;

    setReadCounts((prev) => ({
      ...prev,
      [user.username]: messageCount,
    }));

    setIsCountTrue(false);

    await axios.put(`${import.meta.env.VITE_API_URL}/update-read-count`, {
      username: user.username,
      readCount: messageCount,
    });

    // loadMessages(0, false);

    setTimeout(() => {
      scrollToBottom();
    }, 100);
  }

  function getUserData(user) {
    const conversationId = [user.username, "admin8080"].sort().join("_");

    const userMessages = allMessages.filter(
      (msg) => msg.conversationId === conversationId,
    );

    const onlyUserMessages = userMessages.filter(
      (msg) => msg.username === user.username,
    );

    // console.log(`User Messages: ${userMessages.length}`);

    const count = onlyUserMessages.length > (readCounts[user.username] || 0);

    return {
      count,
      latest: userMessages[userMessages.length - 1]?.text || "",
      latestTime: userMessages[userMessages.length - 1]?.createdAt || null,
    };
  }
  console.log();

  return (
    <>
      {users.map((user, i) => {
        const { count, latest, latestTime } = getUserData(user);

        function formatMessageTime(dateString) {
          const date = new Date(dateString);

          return date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });
        }

        return (
          <div
            key={user.username}
            onClick={() => {
              handleUserClick(user);
              setSelectedUser(user.username);
              setSelectedGender(user.gender);
            }}
            className="flex h-[17%] shrink-0 pl-3 w-full border-2 bg-linear-to-br from-[#d7edb9] to-[#a9d581] border-white/70 hover:from-[#c5e2a5] hover:to-[#91c36d] transition-all duration-300 ease-in-out cursor-pointer rounded-4xl gap-4 items-center 
            max-md:gap-1"
          >
            <div className="rounded-full h-15 w-15">
              <img
                src={user.gender === "Male" ? maleProfile : femaleProfile}
                className="h-15 w-15 rounded-full"
                alt="user"
              />
            </div>

            <div className="flex flex-col justify-center flex-1 min-w-0">
              <p
                className="text-[0.8rem] font-medium
              max-sm:text-[0.65rem]"
              >
                {user.username}
              </p>

              <p className="text-[0.7rem] truncate max-sm:text-[0.55rem]">
                {latest || "No messages yet"}
              </p>
            </div>

            <div className="flex flex-col items-end pr-4 gap-1">
              {isLg && (
                <p className="text-[0.65rem]">
                  {latestTime && formatMessageTime(latestTime)}
                </p>
              )}

              {isSm && count > 0 && (
                <span className="bg-green-700 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {count}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </>
  );
}

export default ChatAdminUsers;
