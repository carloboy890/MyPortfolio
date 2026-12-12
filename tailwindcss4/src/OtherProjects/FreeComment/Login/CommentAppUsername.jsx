import React from "react";
import styles from "./LoginInfo.module.css";

function CommentAppUsername({
  username,
  setUsername,
  regCodeErrorMess,
  regSuccess,
  errorMessSwitch,
  switchField,
  logSuccess,
  loginCodeErrorMess,
}) {
  return (
    <div
      className="h-full w-full flex text-center justify-center items-center flex-col-reverse
    max-xl:h-[60%]
    max-sm:h-auto"
    >
      <div
        className="flex h-full w-[70%] justify-center
      max-sm:w-[90%]"
      >
        <p className=" text-red-700 text-[0.7rem] max-sm:text-[0.5rem] pt-1">
          {switchField === "Register" &&
            (errorMessSwitch ? regSuccess : regCodeErrorMess)}
          {switchField === "Login" &&
            (errorMessSwitch ? logSuccess : loginCodeErrorMess)}
        </p>
      </div>
      <input
        type="text"
        value={username}
        placeholder="Username"
        className={`${styles.input} h-10 !w-[60%]
        max-sm:h-6 max-sm:!w-[55%] max-sm:placeholder:text-xs`}
        onChange={(e) => {
          setUsername(e.target.value);
        }}
      />
    </div>
  );
}

export default CommentAppUsername;
