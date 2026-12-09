import React, { useState, useContext, useEffect, useRef } from "react";
import chatField from "../../assets/ProjectsLogos/OtherProjectsSVG/CommentAppWallpaper/chatField.svg";
import styles from "./Login/LoginInfo.module.css";
import happyEmoji from "../../assets/ProjectsLogos/OtherProjectsSVG/CommentAppWallpaper/Emojis/happyEmoji.png";
import EmojiComponent from "./EmojiComponent";
import InnerChatBox from "./InnerChatBox";
import AdminChatHead from "./AdminChatHead";
import { UsernameContext } from "./FreeCommentApp";
import axios from "axios";
import AdminChatUsers from "./AdminChatUsers";
import PickGender from "./PickGender";
import { useCallback } from "react";
import ChatHeader from "./ChatHeader";
import ChatForm from "./ChatForm";
import UserChatField from "./UserChatField";
import AdminChatField from "./AdminChatField";

function ChatField() {
  const {
    passedAdminUsername,
    passedUsername,
    switchField,
    toGender,
    setToGender,
    setCheckingGender,
    isGender,
    setIsGender,
    handleLogOut,
  } = useContext(UsernameContext);

  const chatEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const isAtBottomRef = useRef(false);
  const isLoadingOldMessagesRef = useRef(false);
  const [chatText, setChatText] = useState("");
  const [showEmojis, setShowEmojis] = useState(false);
  const [errorMess, setErrorMess] = useState("");
  const [messageSucc, setMessageSucc] = useState("");
  const [messageSent, setMessageSent] = useState([]);
  const [openChatHead, setOpenChatHead] = useState(false);
  const [passUserInfo, setPassUserInfo] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [allMessages, setAllMessages] = useState([]);
  const [readCounts, setReadCounts] = useState({});
  const [imageLoaded, setImageLoaded] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  console.log(chatText);
  console.log(messageSent);
  //FETCH ALL MESSAGES (COUNT)
  console.log(passUserInfo);

  useEffect(() => {
    const fetchAllMessages = async () => {
      if (!passedAdminUsername) return;

      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/AskMe-Counts`,
        {
          params: {
            adminUsername: passedAdminUsername,
          },
        },
      );

      setAllMessages(response.data.data);
      setReadCounts(response.data.readCounts);
    };

    fetchAllMessages();

    const interval = setInterval(() => {
      fetchAllMessages();
    }, 3000);

    return () => clearInterval(interval);
  }, [passedAdminUsername]);

  // console.log(readCounts);

  //FETCHED MESSAGES FOR MESSAGE RENDER

  const fetchMessages = async (skip = 0) => {
    let params = {
      limit: 20,
      skip,
    };

    // ADMIN VIEW
    if (passedAdminUsername) {
      params.adminUsername = passedAdminUsername;
      params.selectedUser = selectedUser;
    }

    // NORMAL USER VIEW
    else {
      params.username = passedUsername;
    }

    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/AskMe-Messages`,
      {
        params,
      },
    );

    // console.log(response.data);

    return response.data;
  };

  const loadMessages = async (newSkip = 0, append = false) => {
    if (passedAdminUsername && !selectedUser) {
      setMessageSent([]);
      return;
    }
    const data = await fetchMessages(newSkip);

    if (data.data.length === 0) {
      setHasMore(false);
      return;
    }

    if (append) {
      setMessageSent((prev) => {
        const merged = [...data.data, ...prev];

        return merged.filter(
          (msg, index, self) =>
            index === self.findIndex((m) => m._id === msg._id),
        );
      });
      console.log("RENDER:", messageSent.length);
    } else {
      setMessageSent(data.data);

      requestAnimationFrame(() => {
        scrollToBottom();
      });
    }
  };

  const pollMessages = async () => {
    const data = await fetchMessages(0);

    setMessageSent((prev) => {
      const existingIds = new Set(prev.map((msg) => msg._id));

      const newMessages = data.data.filter((msg) => !existingIds.has(msg._id));

      const currentUsername = passedUsername || passedAdminUsername;
      const incomingMessages = newMessages.filter(
        (msg) => msg.username !== currentUsername,
      );

      if (incomingMessages.length > 0) {
        requestAnimationFrame(() => {
          scrollToBottom();
        });
      }

      let updated = [...prev];

      newMessages.forEach((serverMsg) => {
        const tempIndex = updated.findIndex(
          (msg) =>
            String(msg._id).startsWith("temp-") &&
            msg.text === serverMsg.text &&
            msg.username === serverMsg.username,
        );

        console.log(tempIndex);

        if (tempIndex !== -1) {
          updated[tempIndex] = serverMsg;
        } else {
          updated.push(serverMsg);
        }
      });

      return updated;
    });
  };

  useEffect(() => {
    setMessageSent([]); //AFTER CLICKING THE NEXT USER THIS REFRESHES TO AN EMPTY ARRAY
    setHasMore(true);

    loadMessages(0, false);
    setTimeout(() => {
      scrollToBottom();
    }, 100);

    const interval = setInterval(() => {
      pollMessages();
    }, 3000);

    return () => clearInterval(interval);
  }, [passedUsername, passedAdminUsername, selectedUser]);

  // LOAD MORE (INFINITE SCROLL)

  console.log({
    loadingMore,
    hasMore,
  });

  const loadMore = useCallback(async () => {
    if (loadingMore || !hasMore) return;

    isLoadingOldMessagesRef.current = true;
    setLoadingMore(true);

    try {
      const nextSkip = messageSent.length;

      await loadMessages(nextSkip, true);
    } catch (err) {
      console.error("Load more failed:", err);
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, hasMore, messageSent.length]);

  //SCROLL ANIMATION

  useEffect(() => {
    const el = chatEndRef.current;
    if (!el) return;

    const isAtBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 50;

    // isAtBottomRef.current = isAtBottom;

    const handleScroll = () => {
      isAtBottomRef.current = isAtBottom;
      if (el.scrollTop < 1 && hasMore && !loadingMore) {
        loadMore();
      }
      // console.log(el.scrollTop);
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

  ///DEBUGGING ENDS HERE

  //----->

  useEffect(() => {
    console.log(passedUsername);
    console.log(messageSent);
  }, [messageSent, passedUsername]);

  useEffect(() => {
    const img = new Image();

    img.src = chatField;

    img.onload = () => {
      setImageLoaded(true);
    };
  }, []);

  if (!imageLoaded) {
    return (
      <div className="fixed w-full h-full flex items-center justify-center">
        Loading...
      </div>
    );
  }

  localStorage.setItem("switchField", switchField);

  console.log({
    passedUsername,
    passedAdminUsername,
    selectedUser,
  });

  console.log(switchField);

  return (
    <div className="relative flex justify-center w-full h-full border-4 border-amber-400">
      <div
        className="absolute right-10 top-3 cursor-pointer font-bold z-11"
        onClick={handleLogOut}
      >
        Log Out
      </div>
      {/* {toGender ? (
        <PickGender
          setIsGender={setIsGender}
          setToGender={setToGender}
          passedUsername={passedUsername}
          setCheckingGender={setCheckingGender}
        />
      ) : (
        (passedUsername || selectedUser) && ( */}
      {(switchField === "Registered" || switchField === "LoggedIn") && (
        <div
          className="flex relative justify-center items-center h-full
           max-lg:w-[clamp(300px,20vw,500px )]
          max-lg:w-full max-lg:items-end border-2 w-full border-blue-500"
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
          />
        </div>
      )}

      {passedAdminUsername && (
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
        : null}

      {/* 
      {openChatHead && <AdminChatUsers passedUsername={passedUsername} />} */}
      <div
        className="flex relative justify-center items-center h-full
           max-lg:w-[clamp(300px,20vw,500px )]
          max-lg:w-full max-lg:items-end border-2 w-full border-blue-500"
      >
        {switchField === "AdminLoggedIn" && (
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
          />
        )}
      </div>
    </div>
  );
}

export default ChatField;
