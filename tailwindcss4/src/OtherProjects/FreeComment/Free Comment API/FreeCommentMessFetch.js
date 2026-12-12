import axios from "axios";
//Fetch All Messages

export const fetchAllMessages = async (
  passedAdminUsername,
  setAllMessages,
  setReadCounts,
) => {
  if (!passedAdminUsername) return;

  try {
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/AskMe-Counts`,
      {
        params: {
          adminUsername: passedAdminUsername,
        },
      },
    );

    // setAllMessages(response.data.data);
    // setReadCounts(response.data.readCounts);
    setAllMessages(response.data.data ?? []);
    setReadCounts(response.data.readCounts ?? {});
  } catch (err) {
    console.error("Failed to fetch all messages:", err);
  }
};

//Fetch Messages

export const fetchMessages = async (
  passedAdminUsername,
  selectedUser,
  passedUsername,
  skip = 0,
) => {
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
