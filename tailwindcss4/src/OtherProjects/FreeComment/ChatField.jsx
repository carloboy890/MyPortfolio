import React, { useState, useContext, useEffect, useRef } from "react";
import { UsernameContext } from "./FreeCommentApp";
import { useCallback } from "react";
import UserChatField from "./UserChatField";
import AdminChatField from "./AdminChatField";
import { fetchAllMessages } from "./Free Comment API/FreeCommentMessFetch";
import {
  loadMore as loadMoreApi,
  selectUserLoad,
} from "./Free Comment API/FreeCommentLoadMess";
import RedirectingComponent from "./RedirectingComponent";
import LogoutBtn from "./LogoutBtn";

function ChatField() {
  const {
    passedAdminUsername,
    passedUsername,
    switchField,
    handleLogOut,
    userRegData,
    status,
    setStatus,
  } = useContext(UsernameContext);

  const chatEndRef = useRef(null);
  const isAtBottomRef = useRef(false);
  const isLoadingOldMessagesRef = useRef(false);
  const [chatText, setChatText] = useState("");
  const [showEmojis, setShowEmojis] = useState(false);
  const [errorMess, setErrorMess] = useState("");
  const [messageSucc, setMessageSucc] = useState("");
  const [messageSent, setMessageSent] = useState([]);
  const [passUserInfo, setPassUserInfo] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [allMessages, setAllMessages] = useState([]);
  const [readCounts, setReadCounts] = useState({});
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [isMd, setIsMd] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width <= 1) return;

      setIsMd(width < 768);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    fetchAllMessages(passedAdminUsername, setAllMessages, setReadCounts);

    const interval = setInterval(() => {
      fetchAllMessages(passedAdminUsername, setAllMessages, setReadCounts);
    }, 3000);

    return () => clearInterval(interval);
  }, [passedAdminUsername]);

  useEffect(() => {
    if (!passedAdminUsername || selectedUser || !allMessages?.length) {
      return;
    }

    const latestMessage = allMessages.at(-1);

    const username =
      latestMessage.username === "admin8080"
        ? latestMessage.conversationId
            .split("_")
            .filter((item) => item !== "admin8080")
            .join("_")
        : latestMessage.username;

    setSelectedUser(username);
  }, [allMessages, passedAdminUsername, selectedUser]);

  useEffect(() => {
    return selectUserLoad(
      setMessageSent,
      setHasMore,
      passedAdminUsername,
      passedUsername,
      selectedUser,
      messageSent,
      scrollToBottom,
    );
  }, [passedUsername, passedAdminUsername, selectedUser]);

  //LOADMORE

  const loadMore = useCallback(async () => {
    await loadMoreApi(
      loadingMore,
      hasMore,
      isLoadingOldMessagesRef,
      setLoadingMore,
      messageSent,
      passedAdminUsername,
      selectedUser,
      passedUsername,
      setHasMore,
      setMessageSent,
      scrollToBottom,
    );
  }, [loadingMore, hasMore, messageSent.length]);

  useEffect(() => {
    const el = chatEndRef.current;
    if (!el) return;

    const isAtBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 50;

    const handleScroll = () => {
      isAtBottomRef.current = isAtBottom;
      if (el.scrollTop < 1 && hasMore && !loadingMore) {
        loadMore();
      }
    };

    el.addEventListener("scroll", handleScroll);
    return () => el.removeEventListener("scroll", handleScroll);
  }, [hasMore, loadingMore, loadMore]);

  const scrollToBottom = () => {
    const el = chatEndRef.current;
    if (!el) return;

    el.scrollTop = el.scrollHeight;
  };

  useEffect(() => {
    if (!messageSent.length) return;

    if (isLoadingOldMessagesRef.current) {
      isLoadingOldMessagesRef.current = false;
      return;
    }
  }, [messageSent]);

  // localStorage.setItem("switchField", switchField);

  // console.log(passedUsername);
  // console.log(status);

  return (
    <div
      className="relative flex justify-center items-center w-full h-full
     max-2xl:border-purple-400
     max-xl:border-amber-400
     max-lg:border-green-400
     max-md:border-red-400
     max-sm:border-yellow-400"
    >
      {!isMd && <LogoutBtn handleLogOut={handleLogOut} setStatus={setStatus} />}

      <div>{status === "redirect" && <RedirectingComponent />}</div>

      {(switchField === "Registered" || switchField === "LoggedIn") &&
        status !== "redirect" && (
          <div
            className="flex relative justify-center items-center h-full w-full 
          max-md:items-end"
          >
            <UserChatField
              showEmojis={showEmojis}
              setChatText={setChatText}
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
              isAtBottomRef={isAtBottomRef}
              chatText={chatText}
              setShowEmojis={setShowEmojis}
              setMessageSent={setMessageSent}
              selectedUser={selectedUser}
              setErrorMess={setErrorMess}
              scrollToBottom={scrollToBottom}
              userRegData={userRegData}
              handleLogOut={handleLogOut}
              setStatus={setStatus}
              isMd={isMd}
            />
          </div>
        )}

      {/* {passedAdminUsername && (
        <AdminChatHead
          setOpenChatHead={setOpenChatHead}
          messageSent={allMessages}
          passedUsername={passedUsername}
          passedAdminUsername={passedAdminUsername}
          readCounts={readCounts}
        />
      )}
      {passedAdminUsername
        ? openChatHead && (
            <AdminChatUsers
              passedUsername={passedUsername}
              messageSent={allMessages}
              setPassUserInfo={setPassUserInfo}
              isGender={isGender}
              setSelectedUser={setSelectedUser}
              readCounts={readCounts}
              setReadCounts={setReadCounts}
              scrollToBottom={scrollToBottom}
              loadMessages={loadMessages}
            />
          )
        : null} */}

      {/* 
      {openChatHead && <AdminChatUsers passedUsername={passedUsername} />} */}
      {switchField === "AdminLoggedIn" && status !== "redirect" && (
        <div className="flex relative justify-center items-center w-full h-full">
          <AdminChatField
            allMessages={allMessages}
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
            chatText={chatText}
            setShowEmojis={setShowEmojis}
            setMessageSent={setMessageSent}
            setChatText={setChatText}
            selectedUser={selectedUser}
            setErrorMess={setErrorMess}
            scrollToBottom={scrollToBottom}
            setPassUserInfo={setPassUserInfo}
            setSelectedUser={setSelectedUser}
            readCounts={readCounts}
            setReadCounts={setReadCounts}
            isMd={isMd}
          />
        </div>
      )}
    </div>
  );
}

export default ChatField;
