import React, { useRef, useEffect, useState } from "react";
import Navbar from "../Components/Navbar/Navbar.jsx";
import HomeContainer from "../Components/Home Page/HomeContainer.jsx";
import { useLocation } from "react-router-dom";
import MainBgCover from "../Components/MainBgCover";
import AboutContainer from "../Components/About Page/AboutContainer";
import earthGreenBG from "../assets/earthGreenBG.png";
import Hire from "../Components/Hire Page/Hire.jsx";
// import MyServices from "../Components/MyServices";
import MyExperience from "../Components/Experience Page/MyExperience.jsx";
import MyProjectsNew from "../Components//Project Page/MyProjectsNew";
import MyContacts from "../Components/Contact Page/MyContacts.jsx";
import { motion, MotionConfig } from "framer-motion";
// import NotifContent from "../Components/NotifContent";
import MiniSiri from "../Components/MiniSiri/MiniSiri.jsx";
import Experience2 from "../Components/Experience Page/Experience2.jsx";
import MyService from "../Components/My Service Page/MyService";
import MySkills from "../Components/Skills Page/MySkills";

const Home = () => {
  const [openNotif, setOpenNotif] = useState(false);
  const [certs, setCerts] = useState(null);
  const [isMd, setIsMd] = useState(false);
  const [isXLBelow, setXLBelow] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [activePage, setActivePage] = useState(1);
  const scrollContainerRef = useRef(null);
  const location = useLocation();
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const hireRef = useRef(null);
  const experienceRef = useRef(null);
  const skillsRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);
  const [toClick, setToClick] = useState(false);
  const [openAiBot, setOpenAiBot] = useState(false);
  const [showArrow, setShowArrow] = useState("");
  const [resultMess, setResultMess] = useState("");
  const [onBtnSwitch, setOnBtnSwitch] = useState("");
  const introTimer = useRef(null);
  const exploreTimer = useRef(null);
  const aboutTimer = useRef(null);
  const hireTimer = useRef(null);

  console.count("Home rendered");
  // useEffect(() => {
  //   console.log("Home states changed:", {
  //     isMd,
  //     activePage,
  //     openNotif,
  //     certs,
  //     showVideo,
  //     resultMess,
  //     openAiBot,
  //     toClick,
  //   });
  // }, [
  //   isMd,
  //   activePage,
  //   openNotif,
  //   certs,
  //   showVideo,
  //   resultMess,
  //   openAiBot,
  //   toClick,
  // ]);

  // const renderCount = useRef(0);

  // renderCount.current++;

  // console.log("Home render:", renderCount.current);
  // console.log("openAiBot:", openAiBot);

  // useEffect(() => {
  //   console.log("Home mounted");

  //   return () => {
  //     console.log("Home unmounted");
  //   };
  // }, []);

  useEffect(() => {
    console.log("openAiBot effect:", openAiBot);
  }, [openAiBot]);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width <= 1) return;

      setIsMd(width < 768);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width <= 1) return;

      setXLBelow(width < 1024);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    console.log("activePage changed to:", activePage);
  }, [activePage]);

  return (
    <div>
      <MainBgCover />
      <div
        ref={scrollContainerRef}
        className="absolute w-full h-screen overflow-y-scroll overflow-x-hidden snap-y snap-mandatory font-Jost text-white
        max-md:snap-none"
      >
        {!showVideo && (
          <div className="fixed top-3 left-0 h-[12%] opacity-90 w-full z-50 flex justify-center">
            <Navbar
              homeRef={homeRef}
              aboutRef={aboutRef}
              experienceRef={experienceRef}
              skillsRef={skillsRef}
              projectsRef={projectsRef}
              contactRef={contactRef}
              setOpenNotif={setOpenNotif}
            />
          </div>
        )}
        <div className="fixed h-50 w-130 flex justify-end bottom-0 right-0 z-21 max-md:invisible">
          <MiniSiri
            homeRef={homeRef}
            activePage={activePage}
            setToClick={setToClick}
            toClick={toClick}
            openAiBot={openAiBot}
            setOpenAiBot={setOpenAiBot}
            setShowArrow={setShowArrow}
            showArrow={showArrow}
            resultMess={resultMess}
            setResultMess={setResultMess}
            introTimer={introTimer}
            exploreTimer={exploreTimer}
            aboutTimer={aboutTimer}
            hireTimer={hireTimer}
          />
        </div>

        <motion.div
          ref={homeRef}
          onViewportEnter={() => setActivePage(1)}
          viewport={{ root: scrollContainerRef, amount: 0.5 }}
          className="h-[100vh] relative w-full flex rounded-t-4xl max-2xl:h-auto max-sm:h-auto max-md:bg-transparent snap-start inset-0 z-20 bg-transparent"
          onClick={() => setToClick(false)}
        >
          <HomeContainer
            key={location.key}
            hireRef={hireRef}
            openNotif={openNotif}
            setOpenNotif={setOpenNotif}
            setShowVideo={setShowVideo}
            showVideo={showVideo}
            toClick={toClick}
            openAiBot={openAiBot}
            showArrow={showArrow}
            activePage={activePage}
            setResultMess={setResultMess}
            onBtnSwitch={onBtnSwitch}
            setOnBtnSwitch={setOnBtnSwitch}
            introTimer={introTimer}
            exploreTimer={exploreTimer}
          />
        </motion.div>

        <motion.div
          ref={aboutRef}
          onViewportEnter={() => setActivePage(2)}
          viewport={{ root: scrollContainerRef, amount: 0.5 }}
          className="relative w-full h-[100vh] items-center flex justify-center bg-[#090909] snap-start
              max-sm:h-auto"
        >
          <motion.img
            src={earthGreenBG}
            alt="earth green backGround"
            className="absolute inset-0 w-full h-full object-cover opacity-70"
            // {...(!isMd && {
            //   initial: { opacity: 1, x: 300 },
            //   whileInView: { opacity: 0.7, x: 0 },
            //   viewport: { once: false, amount: 0.5 },
            //   transition: { duration: 2 },
            // })}
            initial={{ opacity: 1, x: 200 }}
            whileInView={{ opacity: 0.7, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 2 }}
          />
          <MotionConfig>
            <AboutContainer
              activePage={activePage}
              setResultMess={setResultMess}
              setOnBtnSwitch={setOnBtnSwitch}
              aboutTimer={aboutTimer}
            />
          </MotionConfig>
        </motion.div>
        <motion.div
          ref={hireRef}
          onViewportEnter={() => setActivePage(3)}
          viewport={{ root: scrollContainerRef, amount: 0.5 }}
          className="relative h-[100vh] justify-center items-center flex snap-start bg-[#090909] max-sm:h-auto"
        >
          <MotionConfig reducedMotion={isMd ? "always" : "never"}>
            <Hire
            // setResultMess={setResultMess}
            // setOnBtnSwitch={setOnBtnSwitch}
            />
          </MotionConfig>
        </motion.div>

        <motion.div
          onViewportEnter={() => setActivePage(4)}
          viewport={{ root: scrollContainerRef, amount: 0.5 }}
          className="relative z-0 h-[100vh] snap-start flex-col flex max-sm:h-auto"
        >
          <MotionConfig reducedMotion={isMd ? "always" : "never"}>
            <MyService />
          </MotionConfig>
        </motion.div>
        <motion.div
          className="relative h-[140vh] flex flex-col justify-center items-center snap-start w-full bg-[#090909] pt-20
          max-sm:h-auto"
          onViewportEnter={() => setActivePage(5)}
          viewport={{ root: scrollContainerRef, amount: 0.5 }}
        >
          <div
            ref={experienceRef}
            className="relative h-[75vh] rounded-t-4xl w-full flex-col flex bg-[#090909] 
            max-lg:h-auto"
          >
            <MotionConfig reducedMotion={isMd ? "always" : "never"}>
              <MyExperience
                setCerts={setCerts}
                setResultMess={setResultMess}
                setOnBtnSwitch={setOnBtnSwitch}
                certs={certs}
              />
            </MotionConfig>
          </div>
          <div
            className="relative h-[75vh] rounded-b-4xl w-full flex-col flex bg-[#090909]
            max-lg:h-auto"
          >
            {" "}
            <MotionConfig reducedMotion={isMd ? "always" : "never"}>
              <Experience2 setCerts={setCerts} certs={certs} isMd={isMd} />
            </MotionConfig>
          </div>
        </motion.div>

        <motion.div
          ref={skillsRef}
          onViewportEnter={() => setActivePage(6)}
          viewport={{ root: scrollContainerRef, amount: 0.5 }}
          className="relative h-[100vh] w-full flex-col flex bg-[#090909]  snap-start"
        >
          <MySkills isXLBelow={isXLBelow} />
        </motion.div>
        <motion.div
          ref={projectsRef}
          onViewportEnter={() => setActivePage(7)}
          viewport={{ root: scrollContainerRef, amount: 0.5 }}
          className="relative h-[100vh] w-[105%] right-11.5 flex-col flex bg-[#ffffff] snap-start
            max-lg:w-full max-lg:right-0
            max-md:h-[90vh] max-sm:h-[80vh]"
        >
          <MotionConfig reducedMotion={isMd ? "always" : "never"}>
            <MyProjectsNew
              activePage={activePage}
              setResultMess={setResultMess}
              setOnBtnSwitch={setOnBtnSwitch}
            />
          </MotionConfig>
        </motion.div>
        <motion.div
          ref={contactRef}
          onViewportEnter={() => setActivePage(8)}
          viewport={{ root: scrollContainerRef, amount: 0.5 }}
          className="relative h-[100vh] w-full flex-col bg-[#090909] flex snap-start
            max-lg:h-[80vh] max-sm:h-auto"
        >
          <MotionConfig reducedMotion={isMd ? "always" : "never"}>
            <MyContacts
              setResultMess={setResultMess}
              setOnBtnSwitch={setOnBtnSwitch}
            />
          </MotionConfig>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
