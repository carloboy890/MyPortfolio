import React, { useState, useEffect, createContext } from "react";
import FreeCommentBG from "./FreeCommentBG";
import ChatField from "./ChatField";
import FreeCommentAppMain from "./FreeCommentAppMain";
import RedirectingComponent from "./RedirectingComponent";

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
  const [authLoading, setAuthLoading] = useState(true);
  const [logoutLoading, setLogoutLoading] = useState(false);

  // useEffect(() => {
  //   const lastActivity = Number(localStorage.getItem("lastActivity"));

  //   const THIRTY_MINUTES = 30 * 60 * 1000;

  //   if (lastActivity && Date.now() - lastActivity > THIRTY_MINUTES) {
  //     localStorage.removeItem("user");
  //     localStorage.removeItem("admin");
  //     localStorage.removeItem("switchField");
  //     localStorage.removeItem("lastActivity");

  //     return;
  //   }

  //   const savedUsername = localStorage.getItem("user");
  //   const savedAdminUsername = localStorage.getItem("admin");

  //   if (savedUsername) {
  //     const user = JSON.parse(savedUsername);

  //     setPassedUsername(user.username);
  //     setUserRegData(user);
  //     setIsGender(user.gender);
  //     setSwitchField("LoggedIn");
  //     setStatus("done");
  //   }

  //   if (savedAdminUsername) {
  //     const admin = JSON.parse(savedAdminUsername);
  //     setPassedAdminUsername(admin.username);
  //     setSwitchField("AdminLoggedIn");
  //     setStatus("done");
  //   }
  // }, []);

  useEffect(() => {
    async function checkAuthentication() {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/auth/me`,
          {
            method: "GET",
            credentials: "include",
          },
        );

        if (!response.ok) {
          setSwitchField("");
          return;
        }

        const data = await response.json();
        console.log(data);

        if (data.success && data.user) {
          if (data.user.role === "admin") {
            setPassedAdminUsername(data.user.username);
            setSwitchField("AdminLoggedIn");
            setStatus("done");
          } else if (data.user.role === "user") {
            setPassedUsername(data.user.username);
            setUserRegData(data.user);
            setIsGender(data.user.gender);
            setSwitchField("LoggedIn");
            setStatus("done");
          }
        }
      } catch (err) {
        console.error("Authentication error:", err);
      } finally {
        setAuthLoading(false);
      }
    }

    checkAuthentication();
  }, []);

  // useEffect(() => {
  //   const THIRTY_MINUTES = 30 * 60 * 1000;

  //   const interval = setInterval(() => {
  //     const lastActivity = Number(localStorage.getItem("lastActivity"));

  //     if (lastActivity && Date.now() - lastActivity > THIRTY_MINUTES) {
  //       handleLogOut();
  //     }
  //   }, 60000); // every minute

  //   return () => clearInterval(interval);
  // }, []);

  async function handleLogOut() {
    if (logoutLoading) return;

    setLogoutLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/logout`,
        {
          method: "POST",
          credentials: "include",
        },
      );

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      setPassedUsername("");
      setPassedAdminUsername("");
      setSwitchField("");
      setStatus("idle");
      setUserRegData({});
      setIsGender("");
      setToGender(false);
      setCheckingGender(true);
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setLogoutLoading(false);
    }

    // localStorage.removeItem("user");
    // localStorage.removeItem("admin");
    // localStorage.removeItem("switchField");
    // localStorage.removeItem("lastActivity");

    // setPassedUsername("");
    // setPassedAdminUsername("");
    // setSwitchField("");
  }

  // if (authLoading) {
  //   return (
  //     <FreeCommentBG>
  //       <RedirectingComponent />
  //     </FreeCommentBG>
  //   );
  // }

  // useEffect(() => {
  //   const updateActivity = () => {
  //     localStorage.setItem("lastActivity", Date.now());
  //   };

  //   updateActivity();

  //   const events = ["click", "mousemove", "keydown", "scroll", "touchstart"];

  //   events.forEach((event) => window.addEventListener(event, updateActivity));

  //   return () => {
  //     events.forEach((event) =>
  //       window.removeEventListener(event, updateActivity),
  //     );
  //   };
  // }, []);

  return (
    <FreeCommentBG>
      <div
        className="relative h-full
      max-xl:flex max-xl:justify-center"
      >
        {authLoading || logoutLoading ? (
          <RedirectingComponent />
        ) : switchField !== "Registered" &&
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
