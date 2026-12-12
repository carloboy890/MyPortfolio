import React from "react";

import styles from "./FreeCommentApp.module.css";

function PickGender({ setIsGender, isGender }) {
  return (
    <div className="z-20 h-[35%] w-full flex justify-center">
      <div className="h-[70%] w-[50%] flex space-x-2">
        <button
          type="button"
          className={`w-1/2 py-4 rounded-3xl bg-linear-to-br from-[#e3f5ff] via-[#b4def0] to-[#8dc5df] border-2 border-[#d6f1ff] text-[#235572] font-bold text-md flex justify-center items-center gap-1 cursor-pointer transition-all duration-300 hover:brightness-105 hover:-translate-y-1 active:scale-95
            ${styles.genderButton} ${styles.maleButton} ${isGender === "Male" ? styles.selectedGender : ""}`}
          onClick={() => setIsGender("Male")}
        >
          <span className="text-xl">♂</span>
          Male
        </button>
        <button
          type="button"
          className={`w-1/2 py-3 rounded-3xl bg-linear-to-br from-[#fff0ed] via-[#f6cbd5] to-[#e9a7bc] border-2 border-[#ffe3e9] text-[#873d59] font-bold text-md flex justify-center items-center gap-1 cursor-pointer transition-all duration-300 hover:brightness-105 hover:-translate-y-1 active:scale-95
            ${styles.genderButton} ${styles.femaleButton} ${isGender === "Female" ? styles.selectedGender : ""}`}
          onClick={() => setIsGender("Female")}
        >
          <span className="text-xl">♀</span>
          Female
        </button>
      </div>
    </div>
  );
}

export default PickGender;
