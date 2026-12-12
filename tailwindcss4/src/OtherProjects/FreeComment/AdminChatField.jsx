import React, { useState } from "react";
import InnerChatBox from "./InnerChatBox";
import ChatForm from "./ChatForm";
import ChatHeader from "./ChatHeader";
import ChatAdminUsers from "./ChatAdminUsers";
import styles from "./FreeCommentApp.module.css";

function AdminChatField({
  errorMess,
  messageSucc,
  messageSent,
  chatEndRef,
  passedUsername,
  passedAdminUsername,
  passUserInfo,
  switchField,
  loadMore,
  hasMore,
  loadingMore,
  isAtBottomRef,
  chatText,
  setShowEmojis,
  setMessageSent,
  setChatText,
  selectedUser,
  setErrorMess,
  scrollToBottom,
  setPassUserInfo,
  setSelectedUser,
  readCounts,
  setReadCounts,
  allMessages,
}) {
  const [selectedGender, setSelectedGender] = useState("");

  return (
    <div className="bg-linear-to-br from-[#d7edb9] to-[#a9d581] h-[80%] w-[60%] rounded-[50px] border-white/70 border-4 p-10 flex space-x-6">
      <div className=" w-[30%] space-y-2">
        <div className="w-full h-[15%]">
          <input
            type="search"
            placeholder="Search for Users..."
            className="w-[70%] rounded-full bg-white/30 backdrop-blur-xl border border-white/50 px-5 py-3 outline-none  placeholder:text-green-800/50 focus:ring-2 focus:ring-white/70"
          />
        </div>
        <div
          className={`h-[84%] min-h-0 flex flex-col rounded-4xl p-3 bg-[#dcf5bb] gap-2 overflow-y-auto ${styles.grassScrollbar}`}
        >
          <ChatAdminUsers
            passedUsername={passedUsername}
            setPassUserInfo={setPassUserInfo}
            setSelectedUser={setSelectedUser}
            readCounts={readCounts}
            setReadCounts={setReadCounts}
            scrollToBottom={scrollToBottom}
            allMessages={allMessages}
            setSelectedGender={setSelectedGender}
          />
          {/* <div className="flex h-[15%] w-full border-2 pl-3 border-white/70 bg-linear-to-br from-[#d7edb9] to-[#a9d581] rounded-4xl gap-4 items-center">
            <div className="rounded-full h-15 w-15 bg-green-500"></div>
            <div className="flex flex-col justify-center">
              <p className="text-[0.8rem] font-medium">Profile Name</p>
              <div className="flex max-sm items-center gap-2">
                <p className="text-[0.7rem]">Message......</p>
              </div>
            </div>
          </div> */}
        </div>
      </div>
      <div className="w-[63%] h-full rounded-[50px]">
        <div className="h-[17%] rounded-t-[50px]">
          <ChatHeader
            switchField={switchField}
            selectedUser={selectedUser}
            selectedGender={selectedGender}
            allMessages={allMessages}
            variant="admin"
          />
        </div>
        <div className=" h-[70%] bg-white/70 flex flex-col justify-end">
          <InnerChatBox
            errorMess={errorMess}
            messageSucc={messageSucc}
            messageSent={messageSent}
            chatEndRef={chatEndRef}
            passedUsername={passedUsername}
            passedAdminUsername={passedAdminUsername}
            passUserInfo={passUserInfo}
            switchField={switchField}
            loadMore={loadMore}
            hasMore={hasMore}
            loadingMore={loadingMore}
            // handleScroll={handleScroll}
            isAtBottomRef={isAtBottomRef}
            variant="admin"
            allMessages={allMessages}
          />
        </div>
        <div className="h-[13%] rounded-b-[50px] flex flex-col justify-center ">
          <ChatForm
            chatText={chatText}
            setShowEmojis={setShowEmojis}
            passedUsername={passedUsername}
            passedAdminUsername={passedAdminUsername}
            setMessageSent={setMessageSent}
            setChatText={setChatText}
            switchField={switchField}
            selectedUser={selectedUser}
            setErrorMess={setErrorMess}
            scrollToBottom={scrollToBottom}
            variant="admin"
          />
        </div>
      </div>
      <div></div>
    </div>
  );
}

export default AdminChatField;
