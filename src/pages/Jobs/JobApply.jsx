import React, { use } from "react";
import { Link, useNavigate, useParams } from "react-router";
import AuthContext from "../../provider/AuthContext";
import axios from "axios";
import Swal from "sweetalert2";

const jobPromise = fetch("http://localhost:5000/jobs").then((res) =>
  res.json(),
);
const JobApply = () => {
  const { user } = use(AuthContext);
  const data = use(jobPromise);
  const { id } = useParams();
  const FindData = data.find((job) => job._id == id);
  const navigate = useNavigate();
  console.log(FindData);

  const handleJobApply = (e) => {
    e.preventDefault();
    console.log(e);
    const form = e.target;
    const linkedin = form.linkedin.value;
    const resume = form.resume.value;

    const application = {
      jobId: id,
      applicant: user.email,
      linkedin,
      resume,
    };
    console.log(application);

    axios
      .post("http://localhost:5000/applications", application)
      .then((res) => {
        console.log(res);
        console.log(res.data);
        if (res.data.insertedId) {
          Swal.fire({
            title: "Your Application submitted Successfully!",
            icon: "success",
            draggable: true,
          });
          navigate("/profile");
        }
      })
      .catch((error) => {
        console.log(error);
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: {error},
        });
      });
  };

  return (
    <section className="my-16">
      <div className="px-2 md:px-0 md:max-w-11/12 lg:max-w-10/12 mx-auto">
        <div className="max-w-3xl mx-auto border border-[#328e6e42] rounded-lg p-10 text-center">
          <h4 className="text-xl md:text-3xl font-bold mb-8">
            Apply For{" "}
            <Link
              className="transition delay-75 duration-200 ease-in-out hover:text-secondary hover:underline"
              to={`/jobs/${id}`}
            >
              {FindData.title}
            </Link>{" "}
            Job
          </h4>
          <form onSubmit={handleJobApply} className="">
            <fieldset className="fieldset space-y-4">
              <input
                type="url"
                name="linkedin"
                className="input py-4 outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary w-full"
                placeholder="Enter Your Linkedin Profile URL"
              />
              <input
                type="url"
                name="resume"
                className="input py-4 outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary w-full"
                placeholder="Enter Your Resume URL"
              />
              <input
                className="btn btn-secondary btn-sm md:btn-lg"
                type="submit"
                value="Apply"
              />
            </fieldset>
          </form>
        </div>
      </div>
    </section>
  );
};

export default JobApply;
