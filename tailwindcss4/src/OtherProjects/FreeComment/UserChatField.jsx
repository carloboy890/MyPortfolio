import React from "react";
import ChatHeader from "./ChatHeader";
import ChatForm from "./ChatForm";
import InnerChatBox from "./InnerChatBox";

function UserChatField({
  showEmojis,
  setChatText,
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
  selectedUser,
  setErrorMess,
  scrollToBottom,
  userRegData,
  handleLogOut,
  setStatus,
  isMd,
}) {
  return (
    <div
      className="w-[50%] h-[80%] flex flex-col rounded-3xl overflow-hidden bg-[#f6ffed]/65 backdrop-blur-md border-2 border-white/70
    max-xl:w-[60%] max-xl:h-[70%]
    max-lg:h-[60%] max-lg:w-[70%]
    max-md:w-full max-md:h-full max-md:rounded-none max-md:bg-transparent max-md:backdrop-blur-none"
    >
      <ChatHeader
        variant="user"
        messageSent={messageSent}
        userRegData={userRegData}
        handleLogOut={handleLogOut}
        setStatus={setStatus}
        isMd={isMd}
      />
      {/* {showEmojis ? (
        <div
          className=" relative w-full h-[20%] pt-3 flex justify-center mb-8
                  max-xl:pt-8 max-xl:mb-0
                  max-lg:pt-3 max-lg:mb-6
                  max-md:h-[5%]"
        >
          <div
            className="absolute z-2 flex w-[50%] max-lg:h-[60%]
                max-md:hidden"
          >
            <EmojiComponent setChatText={setChatText} />
          </div>
        </div>
      ) : null} */}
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
        variant="user"
      />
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
        variant="user"
      />
      {/* Chat Input */}
    </div>
  );
}

export default UserChatField;
