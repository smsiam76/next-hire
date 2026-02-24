import React, { Suspense } from "react";
import HotJobs from "../Jobs/HotJobs";
import Loader from "../../components/Shared/Loader";

const jobPromise = fetch("http://localhost:5000/jobs").then((res) =>
  res.json(),
);
const Home = () => {
  return (
    <>
      <Suspense fallback={<Loader></Loader>}>
        <HotJobs jobPromise={jobPromise}></HotJobs>
      </Suspense>
    </>
  );
};

export default Home;
