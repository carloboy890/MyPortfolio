import React, { useEffect, useState } from "react";
import "./AboutContainer.css";
import pic3 from "../../assets/pic3.jpg";
import LineStyle from "../LineStyle";
import AboutContainerCardDesc from "../About Page/AboutContainerCardDesc";
import AboutContainerDesc from "../About Page/AboutContainerDesc";
import { motion } from "framer-motion";

const AboutContainer = ({
  activePage,
  setResultMess,
  setOnBtnSwitch,
  aboutTimer,
}) => {
  console.log("About Page rendered", {
    activePage,
    aboutTimer,
  });

  useEffect(() => {
    console.log("AboutContainer effect ran");
  }, [activePage, aboutTimer]);
  return (
    <>
      {/* main container */}
      <motion.div
        className="relative w-full bg-transparent flex flex-row justify-center items-center
        max-w-screen-2xl h-[90vh]
        max-2xl:max-w-screen-xl max-2xl:h-[80vh]
        max-lg:w-full max-lg:flex-col 
        max-md:px-6
        max-sm:max-w-full max-sm:h-full max-sm:p-5"
      >
        {/* line container */}
        <LineStyle />
        {/* Left Container Pic */}

        <div
          className="flex w-[85%] relative overflow-hidden rounded-2xl border border-white/20  bg-white/10 backdrop-blur-s shadow-lg shadow-black/20
          max-lg:justify-center
        max-md:w-[90%]
        max-sm:w-full"
        >
          <motion.div
            className="w-[30%] b flex justify-center items-center
          max-xl:w-[40%]
          max-lg:hidden"
            initial={{ opacity: 0, scale: 0, x: 300 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{
              delay: 1,
              duration: 1,
            }}
          >
            <img src={pic3} alt="About" className="w-[75%] rounded-full" />
          </motion.div>
          {/* Content container */}
          <motion.div
            className="w-[60%] justify-center flex items-center
          max-xl:w-[70%] max-lg:w-[90%]
          max-sm:w-full"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{
              delay: 1,
              duration: 1,
            }}
          >
            {AboutContainerDesc.map((value) => (
              <AboutContainerCardDesc
                key={value.id}
                title={value.title}
                age={value.age}
                employmentType1={value.employmentType1}
                employmentType2={value.employmentType2}
                description={value.description}
                service={value.service}
                service1={value.service1}
                service1Desc={value.service1Desc}
                service2={value.service2}
                service2Desc={value.service2Desc}
                activePage={activePage}
                setResultMess={setResultMess}
                setOnBtnSwitch={setOnBtnSwitch}
                aboutTimer={aboutTimer}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </>
  );
};

export default React.memo(AboutContainer);
