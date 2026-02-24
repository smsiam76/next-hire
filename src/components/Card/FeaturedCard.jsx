import React from "react";
import { FaBangladeshiTakaSign } from "react-icons/fa6";
import { IoBagRemoveOutline, IoLocationOutline } from "react-icons/io5";

const FeaturedCard = ({ job }) => {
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
    <div className="flex bg-base-100 shadow-sm p-2 rounded-md">
      <figure className="pt-4">
        <img className="w-10 h-10" src={company_logo} alt={company} />
      </figure>
      <div className="card-body p-2">
        <h2 className="text-sm font-bold">{title}</h2>
        <span className="text-sm flex items-center gap-1">
          <IoBagRemoveOutline /> {jobType}
        </span>
        <div className="card-actions justify-between">
          <p className="flex items-center text-[12px]">
            {salaryRange?.max}{" "}
            {salaryRange?.currency == "bdt" && (
              <FaBangladeshiTakaSign className="ml-1" />
            )}
          </p>
          <p className="flex gap-1 items-center text-[12px]"> <IoLocationOutline /> {location}</p>
        </div>
      </div>
    </div>
  );
};

export default FeaturedCard;
