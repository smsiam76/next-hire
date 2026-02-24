import React, { use } from "react";
import JobCard from "../../components/Card/JobCard";
import { motion } from "motion/react";

const HotJobs = ({ jobPromise }) => {
  const data = use(jobPromise);
  console.log(data);

  return (
    <section className="my-12">
      <div className="px-2 md:px-0 md:max-w-11/12 lg:max-w-10/12 mx-auto">
        <motion.div 
        initial ={{opacity:0, y: - 80}}
        animate={{opacity: 1, y: 0}}
        viewport={{once:true}}
        transition={{duration:.3, ease:'easeInOut'}}
        className="mb-8">
            <h2 className="text-2xl md:text-4xl font-bold text-center">Jobs of the day</h2>
            <p className="px-6 md:px-0 text-lg md:text-xl font-medium text-center">Search and connect with the right candidates faster</p>
        </motion.div>
        <div className="grid gap-8 grid-cols-1 md:grid-cols-2  lg:grid-cols-4">
          {data.map((job) => (
            <JobCard key={job._id} job={job}></JobCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HotJobs;
