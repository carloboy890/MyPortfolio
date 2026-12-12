import { fetchMessages } from "./FreeCommentMessFetch";
import { pollMessages } from "./FreeCommentPolling";

//LOAD MESSAGES

export const loadMessages = async (
  passedAdminUsername,
  selectedUser,
  passedUsername,
  setHasMore,
  setMessageSent,
  messageSent,
  scrollToBottom,
  newSkip = 0,
  append = false,
) => {
  if (passedAdminUsername && !selectedUser) {
    setMessageSent([]);
    return;
  }
  if (!passedAdminUsername && !passedUsername) return;

  const data = await fetchMessages(
    passedAdminUsername,
    selectedUser,
    passedUsername,
    newSkip,
  );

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

// LOAD MORE (INFINITE SCROLL)

export const loadMore = async (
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
) => {
  if (loadingMore || !hasMore) return;

  isLoadingOldMessagesRef.current = true;
  setLoadingMore(true);

  try {
    const nextSkip = messageSent.length;

    await loadMessages(
      passedAdminUsername,
      selectedUser,
      passedUsername,
      setHasMore,
      setMessageSent,
      messageSent,
      scrollToBottom,
      nextSkip,
      true,
    );
  } catch (err) {
    console.error("Load more failed:", err);
  } finally {
    setLoadingMore(false);
  }
};

export const selectUserLoad = (
  setMessageSent,
  setHasMore,
  passedAdminUsername,
  passedUsername,
  selectedUser,
  messageSent,
  scrollToBottom,
) => {
  setMessageSent([]);
  setHasMore(true);

  loadMessages(
    passedAdminUsername,
    selectedUser,
    passedUsername,
    setHasMore,
    setMessageSent,
    messageSent,
    scrollToBottom,
    0,
    false,
  );

  setTimeout(() => {
    scrollToBottom();
  }, 100);

  const interval = setInterval(() => {
    pollMessages(
      passedAdminUsername,
      selectedUser,
      passedUsername,
      setMessageSent,
      scrollToBottom,
    );
  }, 3000);

  return () => clearInterval(interval);
};
