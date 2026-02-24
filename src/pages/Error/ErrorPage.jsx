import Lottie from "lottie-react";
import React from "react";
import { motion } from "motion/react";

import pageError from "../../assets/animation/errorPage.json";
import { useNavigate } from "react-router";
const ErrorPage = () => {
    const navigate = useNavigate();
  return (
    <motion.section
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen flex items-center justify-center"
    >
      <div className="px-4 md:px-0 md:max-w-11/12 lg:max-w-10/12 mx-auto text-center">
        <Lottie
          style={{
            width: "75%",
            margin: "0 auto",
          }}
          animationData={pageError}
        >
          
        </Lottie>
        <button onClick={()=>navigate(-1)} className="btn btn-secondary text-center">Go Back</button>
      </div>
    </motion.section>
  );
};

export default ErrorPage;
