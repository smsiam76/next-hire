import Lottie from "lottie-react";
import React from "react";
import loader from "../../assets/animation/Loader.json";

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-65px)]">
      <Lottie
        className="w-1/2 md:w-1/3 lg:w-1/4"
        animationData={loader}
        loop={true}
        autoplay={true}
      ></Lottie>
    </div>
  );
};

export default Loader;
