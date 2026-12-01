import React, { useEffect, useState } from "react";
import ServicesButtons from "./ServicesButtons";
import EmblaServiceDesc from "./EmblaServiceDesc";
import { easeInOut, motion } from "framer-motion";

function MyService() {
  const [openServiceBtn, setOpenServiceBtn] = useState(false);
  const [serviceBtnText, setServiceBtnText] = useState({
    title: "",
    meaning: "",
  });
  const [isId, setIsId] = useState(0);

  function zoomService() {
    const setId = EmblaServiceDesc.find((items) => isId === items.id);

    if (openServiceBtn && setId) {
      setServiceBtnText({
        title: setId.title,
        meaning: setId.fullMeaning,
        logo: setId.logo,
      });
    }
  }
  useEffect(() => {
    zoomService();
  }, [isId, openServiceBtn]);

  return (
    <div
      className="relative w-full h-full flex justify-center items-center
    max-sm:flex-col"
    >
      <div
        className="p-15 relative overflow-hidden bg-black/40 backdrop-blur-xl shadow-lg shadow-black/20 w-[90%] h-[80%] flex flex-col justify-around 
        max-2xl:h-[75%]
      max-xl:p-12 max-xl:h-[65%]
      max-lg:h-[75%] max-lg:p-8 
      max-md:h-full max-md:w-full max-md:p-5 max-md:justify-center max-md:space-y-10
      max-sm:p-3 max-sm:space-y-3 max-sm:pt-15"
      >
        <div
          className="min-h-[64%] max-h-[65%] flex 
        max-lg:flex-col-reverse max-lg:items-center max-lg:max-h-none max-lg:h-[70%] max-lg:gap-6
        max-md:gap-0 
        max-sm:gap-4 max-sm:pt-0 max-sm:h-full"
        >
          <motion.div
            className="w-[45%] h-full flex flex-col pt-5 space-y-10 
          max-2xl:pt-11
          max-xl:pt-8 max-xl:space-y-6
          max-lg:pt-0 max-lg:h-[55%] max-lg:w-[80%] max-lg:text-center max-lg:space-y-10
          max-md:w-full
          max-sm:p-2 max-sm:h-auto max-sm:space-y-2 max-sm:justify-end"
            initial={{ opacity: 0, x: -300 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0 }}
            transition={{ duration: 0.7, ease: easeInOut }}
          >
            <div
              className="text-[clamp(1.4rem,2.6vw,3.6rem)] leading-[clamp(0.1,1,2)] font-bold max-sm:h-[50px]
            max-sm:flex max-sm:justify-center "
            >
              <span>{serviceBtnText.title || EmblaServiceDesc[0].title}</span>
            </div>
            <div
              className="shrink-0 h-[300px] text-white/75 text-base leading-[clamp(1,2,4)] tracking-wide max-w-2xl text-[clamp(0.7rem,0.85vw,1.3rem)]
            max-md:text-[0.85rem]
            max-sm:text-[0.7rem] max-sm:h-[270px] max-sm:flex max-sm:items-center
            "
            >
              <span>
                {serviceBtnText.meaning || EmblaServiceDesc[0].fullMeaning}
              </span>
            </div>
          </motion.div>
          <motion.div
            className="w-[55%] shrink-0 h-full flex justify-center items-center max-lg:h-[40%]
          max-sm:h-[130px] max-sm:items-start"
            initial={{ opacity: 0, x: 300 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0 }}
            transition={{ duration: 0.7, ease: easeInOut }}
          >
            <img
              src={serviceBtnText.logo || EmblaServiceDesc[0].logo}
              alt={serviceBtnText.title || EmblaServiceDesc[0].title}
              className="w-[35%]
               max-lg:w-[40%]
               max-sm:w-[110px]"
            />
          </motion.div>
        </div>
        <motion.div
          className="w-full h-[25%] flex text-center space-x-2 justify-center
        max-lg:h-[17%]
        max-md:h-[13%]
        max-sm:h-full max-sm:space-x-1 max-sm:space-y-1 max-sm:flex-wrap"
          initial={{ opacity: 0, y: 150 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0 }}
          transition={{ duration: 0.7, ease: easeInOut }}
        >
          {EmblaServiceDesc.map((item) => {
            return (
              <ServicesButtons
                key={item.id}
                setIsId={setIsId}
                id={item.id}
                logo={item.logo}
                title={item.title}
                setOpenServiceBtn={setOpenServiceBtn}
              />
            );
          })}
        </motion.div>
        <div className="max-sm:w-full max-sm:h-10"></div>
      </div>
    </div>
  );
}

export default MyService;
