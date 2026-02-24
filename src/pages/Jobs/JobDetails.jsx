import React, { use, useEffect, useState } from "react";
import job_banner from "../../assets/images/jobDetailsBanner.webp";
import { Link, useLoaderData } from "react-router";
import { IoBagRemoveOutline, IoLocationOutline } from "react-icons/io5";
import { FaBangladeshiTakaSign } from "react-icons/fa6";
import { IoMdBusiness } from "react-icons/io";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { CgCalendarDates } from "react-icons/cg";
import { BiCategory } from "react-icons/bi";
import FeaturedCard from "../../components/Card/FeaturedCard";

const jobPromise = fetch("http://localhost:5000/jobs").then((res) =>
  res.json(),
);
const JobDetails = () => {
  const singleJob = useLoaderData();
  const [categoryJobs, setCategoryJobs] = useState([]);
  const allJobs = use(jobPromise);
  console.log(allJobs);

  console.log(singleJob);

  const {
    _id,
    title,
    location,
    jobType,
    category,
    applicationDeadline,
    salaryRange,
    description,
    company,
    requirements,
    responsibilities,
    status,
    company_logo,
  } = singleJob;
  useEffect(() => {
    const filteredJobs = allJobs.filter((jobs) => jobs.category == category);
    const remainingCatJobs = filteredJobs.filter((jobs) => jobs._id != _id);
    setCategoryJobs(remainingCatJobs);
  }, [allJobs, category, _id]);
  console.log(categoryJobs);

  return (
    <section className="my-16">
      <div className="px-2 md:px-0 md:max-w-11/12 lg:max-w-10/12 mx-auto">
        <figure className="mb-8">
          <img
            className="w-full h-96 object-cover rounded-md"
            src={job_banner}
            alt=""
          />
        </figure>
        <div className="flex flex-col md:flex-row md:justify-between w-full gap-4 md:items-center mb-6">
          <div className="">
            <h3 className="text-2xl md:text-3xl font-bold mb-1">
              We are Hiring {title}
            </h3>
            <div className="flex gap-1 items-center">
              <p className="text-sm flex items-center gap-1">
                <IoBagRemoveOutline /> {jobType}
              </p>
              {status == "active" ? (
                <span className="badge badge-success badge-sm text-white font-semibold ml-4">
                  {status}
                </span>
              ) : (
                <span className="badge badge-success badge-sm text-white font-semibold ml-4">
                  {status}
                </span>
              )}
            </div>
          </div>
          <Link to={`/job-apply/${_id}`} className="btn btn-secondary">Apply Now</Link>
        </div>
        <div className="flex flex-col lg:flex-row gap-10 justify-between">
          <div className="w-full lg:w-3/4">
            <div className="border border-[#328e6e42] p-8 rounded-md mb-4">
              <h3 className="text-xl md:text-2xl font-bold">
                Employment Information
              </h3>
              <span className="block w-full h-0.5 bg-gray-100 mt-2 mb-3"></span>
              <div className="overflow-x-auto text-sm md:text-base">
                <div className="flex flex-col md:flex-row gap-8">
                  <table className="table flex-1">
                    {/* head */}
                    <tbody>
                      {/* row 1 */}
                      <tr>
                        <th>
                          {" "}
                          <span className="flex items-center gap-1">
                            <IoMdBusiness />
                            Industry
                          </span>
                        </th>
                        <td>{company}</td>
                      </tr>
                      {/* row 2 */}
                      <tr>
                        <th>
                          <span className="flex items-center gap-1">
                            <RiMoneyDollarCircleLine />
                            Salary
                          </span>
                        </th>
                        <td className="flex items-center">
                          {" "}
                          {salaryRange?.min}-{salaryRange?.max}{" "}
                          {salaryRange?.currency == "bdt" && (
                            <FaBangladeshiTakaSign className="ml-1" />
                          )}
                        </td>
                      </tr>
                      {/* row 3 */}
                      <tr>
                        <th>
                          {" "}
                          <span className="flex items-center gap-1">
                            <CgCalendarDates />
                            Deadline
                          </span>
                        </th>
                        <td>{applicationDeadline}</td>
                      </tr>
                    </tbody>
                  </table>
                  <table className="table flex-1">
                    {/* head */}
                    <tbody>
                      {/* row 1 */}
                      <tr>
                        <th>
                          {" "}
                          <span className="flex items-center gap-1">
                            <IoBagRemoveOutline /> Job Type
                          </span>
                        </th>
                        <td>{jobType}</td>
                      </tr>
                      {/* row 2 */}
                      <tr>
                        <th>
                          {" "}
                          <span className="flex items-center gap-1">
                            <BiCategory />
                            Category
                          </span>
                        </th>
                        <td>{category}</td>
                      </tr>
                      {/* row 3 */}
                      <tr>
                        <th>
                          {" "}
                          <span className="flex items-center gap-1">
                            <IoLocationOutline />
                            Location
                          </span>
                        </th>
                        <td>{location}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div>
              <p className="mb-4">{description}</p>

              <div className="mb-4">
                <h2 className="text-xl font-semibold mb-4">Our Requirements</h2>
                <ul className="list-disc pl-10">
                  {requirements?.map((list, idx) => (
                    <li key={idx}>{list}</li>
                  ))}
                </ul>
              </div>
              <div className="mb-4">
                <h2 className="text-xl font-semibold mb-4">
                  Our Responsibilities
                </h2>
                <ul className="list-disc pl-10">
                  {responsibilities?.map((list, idx) => (
                    <li key={idx}>{list}</li>
                  ))}
                </ul>
              </div>
              <div className=" space-x-4">
                <Link to={`/job-apply/${_id}`} className="btn btn-secondary">Apply Now</Link>
                <button className="btn btn-secondary">Save Now</button>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/4">
            <div>
              <div className="flex gap-4 items-start border border-[#328e6e42] px-5 py-8 rounded-md mb-4 md:mb-8">
                <figure className="border p-2 rounded-md border-[#328e6e42]">
                  <img
                    className="w-10 md:w-12 h-10 md:h-12"
                    src={company_logo}
                    alt={company}
                  />
                </figure>
                <div>
                  <h4 className="text-lg font-bold">{company}</h4>
                  <p className="text-sm font-medium">{location}</p>
                </div>
              </div>
              <div className="border border-[#328e6e42] px-5 py-8 rounded-md">
                <h4>Similar jobs</h4>
                <span className="block w-full h-0.5 bg-gray-100 mt-2 mb-3"></span>
                <div>
                  {categoryJobs.map((job) => (
                    <FeaturedCard key={job._id} job={job}></FeaturedCard>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JobDetails;
