import React, { useState } from "react";
import FreeCommentAppCard from "./FreeCommentAppCard";
import FreeCommentAppLogos from "./FreeCommentAppUtils/FreeCommentAppLogos";
import FreeCommentAppBtns from "./FreeCommentAppUtils/FreeCommentAppBtns";
import UserFormInfo from "./UserFormInfo";
import FreeCommentAppLine from "./FreeCommentAppLine";
import styles from "./FreeCommentApp.module.css";
import RegistrationField from "./Registration/RegistrationField";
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
  setUserRegData,
  setStatus,
  status,
}) {
  const [hideRegLog, setHideRegLog] = useState(true);

  return (
    <>
      {status !== "redirect" && (
        <div
          className="h-[85%] w-[80%] p-20 rounded-3xl pt-25 space-y-6 bg-white/15 backdrop-blur-[2px] border border-white/40 shadow-2xl shadow-black/10
        max-2xl:pt-20 max-2xl:p-12
        max-xl:p-6 max-xl:flex max-xl:flex-col max-xl:pt-0 max-xl:justify-center max-xl:w-[95%]
        max-lg:w-full"
        >
          {switchField !== "Register" &&
            switchField !== "Registered" &&
            switchField !== "Login" &&
            switchField !== "AdminLogin" && (
              <>
                <div className="flex flex-col space-y-3">
                  <p
                    className="text-[3.3rem] leading-13 font-bold font-Coiny text-center
                  max-2xl:text-[3rem] max-2xl:leading-12
                  max-xl:text-[2.8rem] max-xl:leading-11
                  max-lg:text-[2rem] max-lg:leading-10"
                  >
                    Connect, Chat & Make New Friends!
                  </p>
                  <p
                    className="text-gray-600 text-[1.5rem] font-medium text-center flex flex-col leading-7
                  max-2xl:text-[1.2rem] max-2xl:leading-6
                  max-lg:text-[1rem]"
                  >
                    <span>A simple and modern chat app</span>
                    <span>for everyone.</span>
                  </p>
                </div>
                <div
                  className="h-[30%] p-5 flex gap-4 justify-center border-1
                max-2xl:h-[25%] max-2xl:p-3
                max-xl:h-[20%]
                max-lg:gap-2.5 max-lg:h-[16%] max-lg:p-2.5
                max-md:gap-2 max-md:h-[12%] max-md:p-1"
                >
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
                <div
                  className="gap-3 flex h-[9%] justify-center
                max-xl:h-[7%]
                max-lg:h-[6%]
                max-md:h-[5%]"
                >
                  <UserFormInfo
                    switchField={switchField}
                    setSwitchField={setSwitchField}
                  />
                </div>
                <div className="flex items-center gap-4 w-full">
                  <FreeCommentAppLine />
                </div>
                <div
                  className="h-[9%] flex justify-center
                max-xl:h-[7%]
                max-lg:h-[6%]
                max-md:h-[5%]"
                >
                  <button
                    disabled
                    className={`${styles.grassGlass} !cursor-not-allowed flex font-bold w-1/2 gap-3 h-full justify-center items-center disabled:cursor-not-allowed! disabled:opacity-50
                    max-lg:w-[37%]
                    max-md:gap-1`}
                  >
                    <img
                      src={FreeCommentAppBtns[1].image}
                      alt={FreeCommentAppBtns[1].text}
                      className="h-7 w-8
                      max-lg:h-6 max-lg:w-7
                      max-md:h-[40%] max-md:w-[20%]"
                    />
                    <span
                      className="text-[1rem] font-bold
                    max-2xl:text-[0.9rem] 
                    max-lg:text-[0.7rem]
                    max-md:text-[0.55rem]"
                    >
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
              setUserRegData={setUserRegData}
              setPassedUsername={setPassedUsername}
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
              setUserRegData={setUserRegData}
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
              setPassedAdminUsername={setPassedAdminUsername}
            />
          )}
        </div>
      )}
    </>
  );
}

export default FreeCommentAppMain;
