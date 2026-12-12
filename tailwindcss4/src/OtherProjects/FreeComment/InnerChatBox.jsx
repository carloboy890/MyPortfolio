import React from "react";
import ChatBubble from "./ChatBubble";

function InnerChatBox({
  passedUsername,
  passedAdminUsername,
  messageSent,
  chatEndRef,
  switchField,
  loadingMore,
  variant,
  allMessages,
}) {
  // const ids = messageSent.map((msg) => msg._id);

  // const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);

  // console.log("Duplicates:", duplicates);

  const ids = messageSent.map((msg) => msg._id);

  console.log("Total messages:", ids.length);
  console.log("Unique messages:", new Set(ids).size);

  console.log(messageSent.map((msg) => msg.text));
  console.log(switchField);

  const variants = {
    admin: "p-5 h-full hide-scrollbar",
    user: "h-full rounded-none hide-scrollbar",
  };

  return (
    <div
      className={`p-3 flex overflow-y-auto z-2 flex-col
        ${variants[variant]}`}
      ref={chatEndRef}
    >
      {(switchField === "Registered" ||
        switchField === "LoggedIn" ||
        switchField === "AdminLoggedIn") && (
        <div className="w-full box-border min-h-full flex flex-col shrink-0 justify-end">
          {loadingMore && (
            <div className="text-center z-20 text-xl py-2">
              Opening old messages...
            </div>
          )}

          {messageSent.map((msg) => {
            return (
              <ChatBubble
                key={msg._id}
                messageSent={msg}
                firstMess={messageSent}
                allMessages={allMessages}
                isMine={
                  passedAdminUsername
                    ? msg.role === "admin" || msg.role === "system"
                    : msg.username === passedUsername
                }
              />
            );
          })}
        </div>
      )}

      {switchField === "Community" && (
        <div className="w-full box-border">
          {messageSent.map((msg) => {
            return (
              <ChatBubble
                key={msg._id}
                messageSent={msg}
                isMine={
                  passedAdminUsername
                    ? msg.role === "admin"
                    : msg.username === passedUsername
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

export default InnerChatBox;

//   <div>
//     <ChatBubble />
//   </div>
// </div>

// max-2xl:h-130
// max-xl:w-235 max-xl:h-110
// max-lg:w-182 max-lg:h-83
// max-md:w-full max-md:h-150
// max-sm:h-250"
