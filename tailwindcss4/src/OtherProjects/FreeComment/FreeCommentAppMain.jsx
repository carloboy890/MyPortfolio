import React, { useState } from "react";
import FreeCommentAppCard from "./FreeCommentAppCard";
import FreeCommentAppLogos from "./FreeCommentAppUtils/FreeCommentAppLogos";
import FreeCommentAppBtn from "./FreeCommentAppBtn";
import FreeCommentAppBtns from "./FreeCommentAppUtils/FreeCommentAppBtns";
import UserFormInfo from "./UserFormInfo";
import FreeCommentAppLine from "./FreeCommentAppLine";
import styles from "./FreeCommentApp.module.css";
import RegistrationField from "./Registration/RegistrationField";
import ChatField from "./ChatField";
import LoginInfo from "./Login/LoginInfo";
import AdminLoginInfo from "./Login/adminLoginInfo";

function FreeCommentAppMain({
  switchField,
  setSwitchField,
  isGender,
  setIsGender,
  setPassedUsername,
  setCheckingGender,
  setPassedAdminUsername,
  passedUsername,
}) {
  const [hideRegLog, setHideRegLog] = useState(true);
  const [status, setStatus] = useState("idle");

  return (
    <div className="h-[85%] w-[80%] p-20 rounded-3xl pt-30 space-y-6  bg-white/15 backdrop-blur-[2px] border border-white/40 shadow-2xl shadow-black/10">
      {switchField !== "Register" &&
        switchField !== "Registered" &&
        switchField !== "Login" &&
        switchField !== "AdminLogin" && (
          <>
            <div className="flex flex-col space-y-3">
              <p className="text-[3.5rem] leading-15 font-bold font-Coiny text-center">
                Connect, Chat & Make New Friends!
              </p>
              <p className="text-gray-600 text-[1.5rem] font-medium text-center flex flex-col leading-7">
                <span>A simple and modern chat app</span>
                <span>for everyone.</span>
              </p>
            </div>
            <div className=" h-[30%] p-5 flex gap-4 justify-center">
              {FreeCommentAppLogos.map((item) => {
                return (
                  <FreeCommentAppCard
                    key={item.id}
                    image={item.image}
                    text={item.text}
                  />
                );
              })}
            </div>
            <div className="gap-3 flex h-[9%] justify-center">
              <UserFormInfo
                switchField={switchField}
                setSwitchField={setSwitchField}
              />
            </div>
            <div className="flex items-center gap-4 w-full">
              <FreeCommentAppLine />
            </div>
            <div className="h-[9%] flex justify-center">
              <button
                className={`${styles.grassGlass} !cursor-not-allowed flex font-bold w-1/2 gap-3 h-full justify-center items-center`}
              >
                <img
                  src={FreeCommentAppBtns[1].image}
                  alt={FreeCommentAppBtns[1].text}
                  className="h-7 w-8"
                />
                <span className=" text-[1.1rem] font-bold ">
                  Explore as Guest
                </span>
              </button>
            </div>
          </>
        )}
      {switchField === "Register" && (
        <RegistrationField
          switchField={switchField}
          isGender={isGender}
          setIsGender={setIsGender}
          setSwitchField={setSwitchField}
          hideRegLog={hideRegLog}
          setHideRegLog={setHideRegLog}
          status={status}
          setStatus={setStatus}
        />
      )}
      {switchField === "Login" && (
        <LoginInfo
          switchField={switchField}
          setPassedUsername={setPassedUsername}
          setCheckingGender={setCheckingGender}
          setSwitchField={setSwitchField}
          hideRegLog={hideRegLog}
          setHideRegLog={setHideRegLog}
          status={status}
          setStatus={setStatus}
        />
      )}
      {switchField === "AdminLogin" && (
        <AdminLoginInfo
          switchField={switchField}
          setPassedUsername={setPassedUsername}
          setCheckingGender={setCheckingGender}
          setSwitchField={setSwitchField}
          hideRegLog={hideRegLog}
          setHideRegLog={setHideRegLog}
          status={status}
          setStatus={setStatus}
        />
      )}
    </div>
  );
}

export default FreeCommentAppMain;
