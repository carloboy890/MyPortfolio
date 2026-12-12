import { fetchMessages } from "./FreeCommentMessFetch";

export const pollMessages = async (
  passedAdminUsername,
  selectedUser,
  passedUsername,
  setMessageSent,
  scrollToBottom,
) => {
  if (passedAdminUsername && !selectedUser) return;

  if (!passedAdminUsername && !passedUsername) return;
  const data = await fetchMessages(
    passedAdminUsername,
    selectedUser,
    passedUsername,
    0,
  );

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
