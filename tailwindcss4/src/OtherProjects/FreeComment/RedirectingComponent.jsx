import React from "react";
import styles from "./RedirectingComponent.module.css";

function RedirectingComponent() {
  const letters = ["L", "O", "A", "D", "I", "N", "G"];

  return (
    <div className={`${styles.wrapperGrid} max-md:scale-75`}>
      {letters.map((letter, index) => {
        return (
          <div className={styles.cube} key={index}>
            <div className={`${styles.face} ${styles.faceFront}`}>{letter}</div>
            <div className={`${styles.face} ${styles.faceBack}`} />
            <div className={`${styles.face} ${styles.faceRight}`} />
            <div className={`${styles.face} ${styles.faceLeft}`} />
            <div className={`${styles.face} ${styles.faceTop}`} />
            <div className={`${styles.face} ${styles.faceBottom}`} />
          </div>
        );
      })}
    </div>
  );
}

export default RedirectingComponent;
