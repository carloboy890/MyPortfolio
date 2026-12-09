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
      <div className="h-full w-full flex text-center justify-center items-center flex-col-reverse">
        <p className="text-sm text-center text-[0.7rem] text-red-700">
          {errorMessSwitch ? adminLogSuccess : adminLoginCodeErrorMess}
        </p>
        <div className="flex flex-col h-[75%] gap-2">
          <div
            className="space-y-1 
          max-xl:h-16"
          >
            <input
              type="text"
              placeholder="Username"
              value={adminUsername}
              className={`${styles.input} ${switchField === "AdminLogin" ? "h-10 max-xl:h-4" : ""}`}
              onChange={(e) => {
                setAdminUsername(e.target.value);
              }}
            />
          </div>
          <div
            className="space-y-1 h-18 
          max-xl:h-16"
          >
            <input
              type="password"
              placeholder="Password"
              value={adminPassword}
              className={`${styles.input} ${switchField === "AdminLogin" ? "h-10 max-xl:h-4" : ""}`}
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
