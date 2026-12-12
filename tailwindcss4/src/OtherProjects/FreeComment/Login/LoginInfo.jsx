import React, { useRef, useState } from "react";
import CommentAppUsername from "./CommentAppUsername";
import styles from "../FreeCommentApp.module.css";
import RedirectingComponent from "../RedirectingComponent";

function LoginInfo({
  switchField,
  setPassedUsername,
  setCheckingGender,
  setSwitchField,
  hideRegLog,
  setHideRegLog,
  status,
  setStatus,
  setUserRegData,
}) {
  const [username, setUsername] = useState("");
  const [errorMessSwitch, setErrorMessSwitch] = useState(null);
  const [loginCodeErrorMess, setLoginCodeErrorMess] = useState("");
  const [hideButton, setHideButton] = useState(true);
  const [logSuccess, setLogSuccess] = useState("");
  const isSubmittingRef = useRef(false);

  const step = "loginUser";

  function handleSuccessFlow(success) {
    setStatus("loading");
    setErrorMessSwitch(true);
    console.log(success);
    setTimeout(() => {
      setStatus("success");
      setLogSuccess(success);
      setStatus("loading");
    }, 2000);

    setTimeout(() => {
      setHideRegLog(false);
      setStatus("loggingIn");
      setHideButton(false);
    }, 3000);

    setTimeout(() => {
      setStatus("done");
      setSwitchField("LoggedIn");
    }, 8000);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmittingRef.current) return;

    isSubmittingRef.current = true;

    setStatus("loading");

    console.log("API URL:", import.meta.env.VITE_API_URL);

    try {
      if (step === "loginUser") {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/userLogin`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ username }),
          },
        );

        const data = await response.json();
        setUserRegData(data?.user);
        console.log(data?.user);

        if (data.code === "USERNAME_REQUIRED") {
          setLoginCodeErrorMess(data.message);
          setErrorMessSwitch(false);

          isSubmittingRef.current = false;
          setStatus("idle");
          return;
        }

        if (data.code === "NO_USER_FOUND") {
          setLoginCodeErrorMess(data.message);
          setErrorMessSwitch(false);

          isSubmittingRef.current = false;
          setStatus("idle");
          return;
        }

        if (data.code === "INVALID_USERNAME") {
          setLoginCodeErrorMess(data.message);
          setErrorMessSwitch(false);

          isSubmittingRef.current = false;
          setStatus("idle");
          return;
        }

        if (data.code === "USER_LOGGED_IN") {
          // setHideBackButton(false);
          localStorage.setItem(
            "user",
            JSON.stringify({
              username: data.user?.username,
              gender: data.user?.gender,
              role: "user",
            }),
          );
          setCheckingGender(true);
          handleSuccessFlow(data.message);
          setPassedUsername(data.user?.username);
          return;
        }
      }
      setLoginCodeErrorMess("Login failed. Please try again.");
      setErrorMessSwitch(false);
      isSubmittingRef.current = false;
      setStatus("idle");
    } catch (err) {
      console.error("Error connecting to the server:", err);

      setLoginCodeErrorMess("Unable to connect to the server.");
      setErrorMessSwitch(false);

      isSubmittingRef.current = false;
      setStatus("idle");
    }
  };

  return (
    <>
      {" "}
      <div
        className=" w-full h-full flex justify-center items-center
      max-sm:items-center"
      >
        {hideRegLog && (
          <div
            className="h-[80%] w-[95%] relative z-10 gap-3 flex flex-col items-center justify-center bg-white/80 rounded-4xl p-5 backdrop-blur-[2px] border-4 border-white/100 shadow-2xl shadow-black/10
           max-2xl:w-[95%]
          max-xl:h-[75%]"
          >
            <div
              className="flex h-auto w-full flex-col gap-4 items-center
            max-sm:gap-2"
            >
              <div
                className="w-full h-[90%] text-center space-y-2
              max-sm:space-y-1"
              >
                <p
                  className="text-[2.8rem] font-bold font-Coiny leading-11
                max-sm:text-[2rem] max-sm:leading-8"
                >
                  Chat<span className="text-green-600">Connect</span>
                </p>
                <p
                  className="text-[1rem] leading-5 font-medium text-gray-600
                max-sm:text-[0.7rem]"
                >
                  Connect, Chat & Make New Friends!
                </p>
              </div>
              <div className="w-[80%] border-1 border-gray-400/35 h-0.5"></div>
              <div className="w-full h-[90%] text-center">
                <p
                  className="text-[2.3rem] font-bold font-Coiny leading-11
                max-sm:text-[2rem]"
                >
                  Welcome!
                </p>
                <p
                  className="text-[1rem] leading-5 font-medium text-gray-600
                max-sm:text-[0.7rem]"
                >
                  Login to continue chatting
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col items-center w-full h-[26%] 
              max-sm:h-auto"
            >
              <CommentAppUsername
                username={username}
                setUsername={setUsername}
                logSuccess={logSuccess}
                errorMessSwitch={errorMessSwitch}
                loginCodeErrorMess={loginCodeErrorMess}
                switchField={switchField}
              />
              {/* ))} */}
              {hideButton && (
                <div
                  className="space-x-2 flex justify-center items-center h-full w-[50%]
                  max-xl:h-[60%] max-xl:items-start
                max-sm:h-auto max-sm:items-end"
                >
                  <button
                    disabled={status === "loading" || status === "loggingIn"}
                    type="button"
                    onClick={() => setSwitchField("")}
                    className={`${styles.grassGlass} h-[70%] w-1/2 font-medium
                    max-xl:h-[60%]
                    max-md:h-[50%] max-md:text-[0.9rem]
                    max-sm:h-[70%] max-sm:text-[0.7rem] max-sm:flex max-sm:justify-center max-sm:items-center max-sm:p-1
         ${
           status === "loading"
             ? "bg-gray-300 opacity-70 !cursor-wait"
             : "bg-gradient-to-b from-slate-50 to-slate-200 cursor-pointer hover:opacity-90"
         }`}
                  >
                    <span>Back</span>
                  </button>
                  <button
                    disabled={status === "loading" || status === "loggingIn"}
                    type="submit"
                    className={`${styles.grassGlass} h-[70%] w-1/2 font-medium
                    max-xl:h-[60%]
                    max-md:h-[50%] max-md:text-[0.9rem]
                    max-sm:h-[70%] max-sm:text-[0.7rem] max-sm:flex max-sm:justify-center max-sm:items-center max-sm:p-1
         ${
           status === "loading"
             ? "bg-gray-300 opacity-70 !cursor-wait"
             : "bg-gradient-to-b from-slate-50 to-slate-200 cursor-pointer hover:opacity-90"
         }`}
                  >
                    <span>Enter</span>
                  </button>
                </div>
              )}
            </form>
          </div>
        )}
        {status === "loggingIn" && <RedirectingComponent />}
      </div>
    </>
  );
}

export default LoginInfo;
