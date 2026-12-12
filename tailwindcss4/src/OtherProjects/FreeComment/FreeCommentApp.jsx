import React, { useState, useEffect, createContext } from "react";
import FreeCommentBG from "./FreeCommentBG";
import ChatField from "./ChatField";
import FreeCommentAppMain from "./FreeCommentAppMain";

export const UsernameContext = createContext();

function FreeCommentApp() {
  const [switchField, setSwitchField] = useState("");
  const [passedUsername, setPassedUsername] = useState("");
  const [passedAdminUsername, setPassedAdminUsername] = useState("");
  const [toGender, setToGender] = useState(false);
  const [checkingGender, setCheckingGender] = useState(true);
  const [userRegData, setUserRegData] = useState({});
  const [isGender, setIsGender] = useState("");
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const lastActivity = Number(localStorage.getItem("lastActivity"));

    const THIRTY_MINUTES = 30 * 60 * 1000;

    if (lastActivity && Date.now() - lastActivity > THIRTY_MINUTES) {
      localStorage.removeItem("user");
      localStorage.removeItem("admin");
      localStorage.removeItem("switchField");
      localStorage.removeItem("lastActivity");

      return;
    }

    const savedUsername = localStorage.getItem("user");
    const savedAdminUsername = localStorage.getItem("admin");
    // const savedSwitchField = localStorage.getItem("switchField");

    if (savedUsername) {
      const user = JSON.parse(savedUsername);

      setPassedUsername(user.username);
      setUserRegData(user);
      setIsGender(user.gender);
      setSwitchField("LoggedIn");
      setStatus("done");
      // const user = JSON.parse(savedUsername);
      // setPassedUsername(user.username);
    }

    if (savedAdminUsername) {
      const admin = JSON.parse(savedAdminUsername);
      setPassedAdminUsername(admin.username);
      setSwitchField("AdminLoggedIn");
      setStatus("done");
    }

    // if (savedSwitchField) {
    //   setSwitchField(savedSwitchField);
    // }
  }, []);

  useEffect(() => {
    const THIRTY_MINUTES = 30 * 60 * 1000;

    const interval = setInterval(() => {
      const lastActivity = Number(localStorage.getItem("lastActivity"));

      if (lastActivity && Date.now() - lastActivity > THIRTY_MINUTES) {
        handleLogOut();
      }
    }, 60000); // every minute

    return () => clearInterval(interval);
  }, []);

  function handleLogOut() {
    localStorage.removeItem("user");
    localStorage.removeItem("admin");
    localStorage.removeItem("switchField");
    localStorage.removeItem("lastActivity");

    setPassedUsername("");
    setPassedAdminUsername("");
    setSwitchField("");
  }

  useEffect(() => {
    const updateActivity = () => {
      localStorage.setItem("lastActivity", Date.now());
    };

    updateActivity();

    const events = ["click", "mousemove", "keydown", "scroll", "touchstart"];

    events.forEach((event) => window.addEventListener(event, updateActivity));

    return () => {
      events.forEach((event) =>
        window.removeEventListener(event, updateActivity),
      );
    };
  }, []);

  console.log(passedUsername);

  return (
    <FreeCommentBG>
      <div
        className="relative h-full
      max-xl:flex max-xl:justify-center"
      >
        {switchField !== "Registered" &&
        switchField !== "LoggedIn" &&
        switchField !== "AdminLoggedIn" ? (
          <div
            className="relative flex items-center justify-center h-full w-[47%]
             max-2xl:border-purple-500
             max-xl:border-amber-500 max-xl:w-[50%]
             max-lg:border-green-500 max-lg:w-[60%]
             max-md:border-red-500 max-md:w-[80%]
             max-sm:border-yellow-300 max-sm:w-[90%]
          z
          "
          >
            <FreeCommentAppMain
              switchField={switchField}
              setSwitchField={setSwitchField}
              isGender={isGender}
              setIsGender={setIsGender}
              passedUsername={passedUsername}
              setPassedAdminUsername={setPassedAdminUsername}
              setPassedUsername={setPassedUsername}
              setCheckingGender={setCheckingGender}
              setUserRegData={setUserRegData}
              status={status}
              setStatus={setStatus}
            />
          </div>
        ) : (
          <UsernameContext.Provider
            value={{
              passedAdminUsername,
              passedUsername,
              switchField,
              toGender,
              setToGender,
              setCheckingGender,
              checkingGender,
              isGender,
              setIsGender,
              handleLogOut,
              userRegData,
              status,
              setStatus,
            }}
          >
            <ChatField />
          </UsernameContext.Provider>
        )}
      </div>
    </FreeCommentBG>
  );
}

export default FreeCommentApp;
