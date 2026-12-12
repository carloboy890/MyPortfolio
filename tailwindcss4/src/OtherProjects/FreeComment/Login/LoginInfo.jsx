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
              username: data.user.username,
              gender: data.user.gender,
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
          <div className="h-[80%] w-[85%] relative z-10 gap-3 flex flex-col items-center justify-center bg-white/80 rounded-4xl p-5 backdrop-blur-[2px] border-4 border-white/100 shadow-2xl shadow-black/10">
            <div className="flex h-[40%] w-full flex-col gap-4 items-center">
              <div className="w-full h-[90%] text-center space-y-2">
                <p className="text-[3.2rem] font-bold font-Coiny leading-11">
                  Chat<span className="text-green-600">Connect</span>
                </p>
                <p className="text-[1rem] leading-5 font-medium text-gray-600">
                  Connect, Chat & Make New Friends!
                </p>
              </div>
              <div className="w-[80%] border-1 border-gray-400/35 h-0.5"></div>
              <div className="w-full h-[90%] text-center">
                <p className="text-[2.5rem] font-bold font-Coiny leading-11">
                  Welcome!
                </p>
                <p className="text-[1rem] leading-5 font-medium text-gray-600">
                  Login to continue chatting
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col items-center w-full h-[26%]"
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
                <div className="space-x-2 flex justify-center items-center h-full w-[50%]">
                  <button
                    disabled={status === "loading"}
                    type="button"
                    onClick={() => setSwitchField("")}
                    className={`${styles.grassGlass} h-[70%] w-1/2 font-medium
         ${
           status === "loading"
             ? "bg-gray-300 opacity-70 !cursor-wait"
             : "bg-gradient-to-b from-slate-50 to-slate-200 cursor-pointer hover:opacity-90"
         }`}
                  >
                    Back
                  </button>
                  <button
                    disabled={status === "loading" || status === "loggingIn"}
                    type="submit"
                    className={`${styles.grassGlass} h-[70%] w-1/2 font-medium
         ${
           status === "loading"
             ? "bg-gray-300 opacity-70 !cursor-wait"
             : "bg-gradient-to-b from-slate-50 to-slate-200 cursor-pointer hover:opacity-90"
         }`}
                  >
                    Enter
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
