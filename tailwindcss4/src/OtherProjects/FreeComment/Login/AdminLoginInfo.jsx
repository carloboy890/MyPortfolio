import React, { useRef, useState } from "react";
import CommentAppUsername from "./CommentAppUsername";
import CommentAdminInputField from "./CommentAdminInputField";
import LoggingInComponent from "./LoggingInComponent";
import RedirectingComponent from "../RedirectingComponent";
import styles from "../FreeCommentApp.module.css";

function AdminLoginInfo({
  switchField,
  setPassedAdminUsername,
  setSwitchField,
  status,
  setStatus,
  hideRegLog,
  setHideRegLog,
}) {
  const [adminUsername, setAdminUsername] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [errorMessSwitch, setErrorMessSwitch] = useState(null);
  const [adminLoginCodeErrorMess, setAdminLoginCodeErrorMess] = useState("");
  const [hideButton, setHideButton] = useState(true);
  const [adminlogSuccess, setLogSuccess] = useState("");
  const isSubmittingRef = useRef(false);

  const step = "loginAdmin";

  function handleSuccessFlow(success) {
    setStatus("loading");
    setErrorMessSwitch(true);
    console.log(success);
    setTimeout(() => {
      setStatus("success");
      setLogSuccess(success);
    }, 2000);

    setTimeout(() => {
      setHideRegLog(false);
      setStatus("loggingIn");
      setHideButton(false);
    }, 3000);

    setTimeout(() => {
      setStatus("done");
      setSwitchField("AdminLoggedIn");
      // setHideInfoField(false);
      // setHideUserInfo(false);
    }, 8000);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (step === "loginAdmin") {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/adminLogin`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ adminUsername, adminPassword }),
          },
        );

        const data = await response.json();

        if (data.code === "USERNAME_REQUIRED") {
          setAdminLoginCodeErrorMess(data.message);
          setErrorMessSwitch(false);
        }
        if (data.code === "PASSWORD_REQUIRED") {
          setAdminLoginCodeErrorMess(data.message);
          setErrorMessSwitch(false);
        }
        if (data.code === "INVALID_PASSWORD") {
          setAdminLoginCodeErrorMess(data.message);
          setErrorMessSwitch(false);
        }

        if (data.code === "NO_ADMIN_FOUND") {
          setAdminLoginCodeErrorMess(data.message);
          setErrorMessSwitch(false);
        }

        if (data.code === "ADMIN_LOGGED_IN") {
          // setHideBackButton(false);
          localStorage.setItem(
            "admin",
            JSON.stringify({
              username: adminUsername,
              role: "admin",
            }),
          );
          localStorage.removeItem("user");
          handleSuccessFlow(data.message);
          setPassedAdminUsername(data.adminUsername);

          return;
        }
      }

      setAdminLoginCodeErrorMess("Login failed. Please try again.");
      setErrorMessSwitch(false);
      isSubmittingRef.current = false;
      setStatus("idle");
    } catch (err) {
      console.error("Error connecting to the server:", err);
    }
  };

  return (
    <>
      <div className=" w-full h-full flex justify-center items-center max-sm:items-center">
        {hideRegLog && (
          <div
            className="h-[80%] w-[85%] relative z-10 gap-3 flex flex-col items-center justify-center bg-white/80 rounded-4xl p-5 backdrop-blur-[2px] border-4 border-white/100 shadow-2xl shadow-black/10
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
              className="flex flex-col items-center w-full h-[38%]"
            >
              <>
                <CommentAdminInputField
                  adminUsername={adminUsername}
                  setAdminUsername={setAdminUsername}
                  adminLogSuccess={adminlogSuccess}
                  errorMessSwitch={errorMessSwitch}
                  adminLoginCodeErrorMess={adminLoginCodeErrorMess}
                  switchField={switchField}
                  adminPassword={adminPassword}
                  setAdminPassword={setAdminPassword}
                />
              </>
              {hideButton && (
                <div
                  className="space-x-2 flex justify-center items-center h-full w-[50%]
                max-xl:h-[60%] max-xl:items-start
                max-sm:h-auto max-sm:items-end"
                >
                  <button
                    onClick={() => setSwitchField("")}
                    disabled={status === "loading" || status === "loggingIn"}
                    type="button"
                    className={`${styles.grassGlass} h-[70%] w-1/2 font-medium
                    max-xl:h-[60%]
                    max-md:h-[50%] max-md:text-[0.9rem]
                    max-sm:h-[70%] max-sm:text-[0.7rem] max-sm:flex max-sm:justify-center max-sm:items-center max-sm:p-1
         ${
           status === "loading"
             ? "bg-gray-300 !cursor-wait opacity-70"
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
             ? "bg-gray-300 !cursor-wait opacity-70"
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

export default AdminLoginInfo;
