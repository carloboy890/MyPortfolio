import React, { useRef, useState } from "react";
import CommentAppUsername from "../Login/CommentAppUsername";
import CommentAppPassword from "../Login/CommentAdminInputField";
import CommentInfoField from "../CommentInfoField";
import RedirectingComponent from "../RedirectingComponent";
import styles from "../FreeCommentApp.module.css";
import PickGender from "../PickGender";

function RegistrationField({
  setHideInfoField,
  switchField,
  hideBackButton,
  isGender,
  setIsGender,
  setSwitchField,
  setHideRegLog,
  hideRegLog,
  status,
  setStatus,
  setUserRegData,
  setPassedUsername,
}) {
  const [username, setUsername] = useState("");
  const [regCodeErrorMess, setRegCodeErrorMess] = useState("");
  const [regSuccess, setRegSuccess] = useState("");
  const [errorMessSwitch, setErrorMessSwitch] = useState(null);
  const [hideButton, setHideButton] = useState(true);
  const isSubmittingRef = useRef(false);

  const step = "regUsername";

  console.log(switchField);

  function handleSuccessFlow(success, message) {
    setStatus("loading");
    setErrorMessSwitch(true);
    console.log(success);
    setTimeout(() => {
      setStatus("success");
      setRegSuccess(message);
      setStatus("loading");
    }, 2000);

    setTimeout(() => {
      setHideRegLog(false);
      setStatus("loggingIn");
      setHideButton(false);
    }, 3000);

    setTimeout(() => {
      setStatus("done");
      // setHideInfoField(true);
      setSwitchField("Registered");
    }, 8000);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmittingRef.current) return;

    isSubmittingRef.current = true;

    setStatus("loading");

    try {
      if (step === "regUsername") {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/reg-username`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ username, gender: isGender }),
          },
        );

        const data = await response.json();
        setUserRegData(data?.user);

        if (data.code === "USER_EXISTS") {
          setRegCodeErrorMess(data.message);
          setErrorMessSwitch(false);

          isSubmittingRef.current = false;
          setStatus("idle");
          return;
        }

        if (data.code === "USERNAME_REQUIRED") {
          setRegCodeErrorMess(data.message);
          setErrorMessSwitch(false);

          isSubmittingRef.current = false;
          setStatus("idle");
          return;
        }

        if (data.code === "ADMIN_DETECTED") {
          isSubmittingRef.current = false;
          setStatus("idle");
          return;
        }

        if (data.code === "GENDER_NOT_FOUND") {
          setRegCodeErrorMess(data.message);
          setErrorMessSwitch(false);

          isSubmittingRef.current = false;
          setStatus("idle");
          return;
        }

        if (data.code === "USER_CREATED") {
          // setHideBackButton(false);
          localStorage.setItem(
            "user",
            JSON.stringify({
              username: data.user.username,
              gender: data.user.gender,
            }),
          );
          handleSuccessFlow(data.success, data.message1);
          setPassedUsername(data?.user?.username);
          return;
        }
      }
      setRegCodeErrorMess("Registration failed. Please try again.");
      setErrorMessSwitch(false);
      isSubmittingRef.current = false;
      setStatus("idle");
    } catch (err) {
      console.error("Error connecting to the server:", err);

      setRegCodeErrorMess("Unable to connect to the server.");
      setErrorMessSwitch(false);

      isSubmittingRef.current = false;
      setStatus("idle");
    }
  };

  return (
    <>
      <div
        className=" w-full h-full flex justify-center items-center
      max-sm:items-center"
      >
        {hideRegLog && (
          <div
            className="h-[80%] space-y-4 w-[95%] relative z-10 flex flex-col items-center justify-center bg-white/80 rounded-4xl p-5 backdrop-blur-[2px] border-4 border-white/100 shadow-2xl shadow-black/10
          max-2xl:w-[95%]
          max-xl:h-[75%]
          max-sm:space-y-2"
          >
            <div
              className="w-full h-[32%] text-center flex-col flex justify-center space-y-3
            max-xl:h-[28%]
            max-sm:h-auto"
            >
              <p
                className="text-[2.8rem] leading-10 font-bold font-Coiny
              max-sm:text-[2rem] max-sm:leading-8"
              >
                Create an <span className="text-green-600">Account</span>
              </p>
              <p
                className="text-[1rem] leading-5 font-medium text-gray-600
              max-sm:text-[0.7rem] max-sm:leading-4.5"
              >
                Join our community and start chatting
                <span className="block">with new friends.</span>
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col items-center w-full h-[40%] border-purple-500"
            >
              <PickGender isGender={isGender} setIsGender={setIsGender} />
              <CommentAppUsername
                username={username}
                setUsername={setUsername}
                regSuccess={regSuccess}
                errorMessSwitch={errorMessSwitch}
                switchField={switchField}
                regCodeErrorMess={regCodeErrorMess}
              />

              {hideButton && (
                <div
                  className="space-x-2 flex justify-center items-center h-full w-[50%]
                max-xl:h-[60%] max-xl:items-start
                max-sm:h-auto max-sm:items-end"
                >
                  <button
                    // onClick={setHideInfoField}
                    disabled={status === "loading"}
                    onClick={() => setSwitchField("")}
                    type="button"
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
                    disabled={status === "loading"}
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

export default RegistrationField;
