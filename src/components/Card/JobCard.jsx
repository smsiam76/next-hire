import React from "react";
import { FaBangladeshiTakaSign } from "react-icons/fa6";
import { IoBagRemoveOutline, IoLocationOutline } from "react-icons/io5";
import { Link } from "react-router";
import { motion } from "motion/react";

const JobCard = ({ job }) => {
  const {
    _id,
    company,
    company_logo,
    title,
    location,
    salaryRange,
    description,
    requirements,
    jobType,
    applicationDeadline,
  } = job;
  return (
    <motion.div 
    initial={{opacity: .5, y:40}}
    animate={{opacity: 1, y:0 }}
    viewport={{ once: true }}
    transition={{duration:.1, ease: 'easeIn'}}
    className="card bg-[#328e6e14] border border-[#328e6e14] shadow-sm p-4 md:p-6 transition delay-100 duration-300 ease-in-out hover:-translate-y-2 hover:bg-white hover:border-[#328e6e42]">
      <div className="flex gap-2">
        <figure>
          <img className="w-10 md:w-12 h-10 md:h-12" src={company_logo} alt={company} />
        </figure>
        <div>
          <h4 className="md:text-lg font-bold text-primary">{company} </h4>
          <p className="text-sm flex gap-1 items-center">
            <IoLocationOutline />
            {location}
          </p>
        </div>
      </div>
      <div className="card-body px-0">
        <div>
          <h2 className="card-title">{title}</h2>           
            <span className="text-sm flex items-center gap-1"><IoBagRemoveOutline /> {jobType}</span>
        </div>
        {description.length > 100 ? (
          <p className="text-justify">{description.slice(0, 100)}...</p>
        ) : (
          <p className="text-justify">{description}</p>
        )}
        <div className="card-actions mb-3">
          {requirements?.map((req, idx) => (
            <button
              key={idx}
              className="badge badge-sm badge-outline bg-[#328e6e42] hover:text-primary duration-200"
            >
              {req}
            </button>
          ))}
        </div>
        <span className="text-sm mb-2 font-semibold text-red-600">Deadline: {applicationDeadline}</span>
        <div className="card-actions justify-between items-center">
          <p className="font-semibold text-sm flex items-center">
            <FaBangladeshiTakaSign className="mr-1" /> {salaryRange?.min}-{salaryRange?.max} {salaryRange?.currency}
          </p>
          <Link
            to={`/jobs/${_id}`}
            className="btn btn-secondary text-white btn-sm"
          >
            Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default JobCard;
