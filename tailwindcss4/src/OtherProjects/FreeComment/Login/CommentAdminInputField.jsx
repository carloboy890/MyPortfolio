import React from "react";
import styles from "./LoginInfo.module.css";

function CommentAdminInputField({
  adminPassword,
  setAdminPassword,
  errorMessSwitch,
  switchField,
  adminUsername,
  setAdminUsername,
  adminLogSuccess,
  adminLoginCodeErrorMess,
}) {
  return (
    <>
      <div
        className="h-full w-full flex text-center justify-end items-center flex-col-reverse
    max-xl:h-[60%]
    max-sm:h-auto"
      >
        <div
          className="flex h-auto w-[70%] justify-center
      max-sm:w-[90%]"
        >
          <p className=" text-red-700 text-[0.7rem] max-sm:text-[0.5rem] pt-1">
            {errorMessSwitch ? adminLogSuccess : adminLoginCodeErrorMess}
          </p>
        </div>
        <div className="flex flex-col h-auto w-full gap-2">
          <div className="space-y-1">
            <input
              type="text"
              placeholder="Username"
              value={adminUsername}
              className={`${styles.input}  h-10 !w-[60%]
        max-sm:h-6 max-sm:!w-[55%] max-sm:placeholder:text-xs max-sm:text-[0.6rem]`}
              onChange={(e) => {
                setAdminUsername(e.target.value);
              }}
            />
          </div>
          <div className="space-y-1">
            <input
              type="password"
              placeholder="Password"
              value={adminPassword}
              className={`${styles.input} h-10 !w-[60%]
        max-sm:h-6 max-sm:!w-[55%] max-sm:placeholder:text-xs max-md:text-[0.6rem]`}
              onChange={(e) => {
                setAdminPassword(e.target.value);
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default CommentAdminInputField;

// ${switchField === "AdminLogin" ? "h-10 max-xl:h-4" : ""}
