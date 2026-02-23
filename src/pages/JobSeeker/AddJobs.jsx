import React from 'react';

const AddJobs = () => {
    return (
        <section className='py-12'>

            <form className='px-4 md:px-0 md:max-w-11/12 lg:max-w-10/12 mx-auto'>
                {/* Basic Job Information */}
                <fieldset className="fieldset border-base-300 rounded-box border p-4 space-y-4 mb-8">
                    <legend className="fieldset-legend text-2xl">Basic Job information</legend>

                    <div>
                        <label className="label mb-2">Job Title</label>
                        <input
                            type="text" name='title'
                            className="input w-full outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary" placeholder="Title" />
                    </div>

                    <div>
                        <label className="label mb-2">Job Location</label>
                        <input type="text" name='location'
                            className="input w-full outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary" placeholder="Location" />
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>
                        <fieldset className="fieldset">
                            <label className="label mb-2">Job Type</label>
                            <select defaultValue="job-type" name='jobType'
                                className="select w-full outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary">
                                <option>Select Job Type</option>
                                <option>Full Time</option>
                                <option>Part Time</option>
                                <option>Remote</option>
                                <option>Internship</option>
                                <option>Contract</option>
                            </select>
                        </fieldset>
                        <fieldset className="fieldset">
                            <label className="label mb-2">Category</label>
                            <select defaultValue="job-type" name='category'
                                className="select w-full outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary">
                                <option>Select Category</option>
                                <option>Backend</option>
                                <option>Frontend</option>
                                <option>Marketing</option>
                                <option>Designer</option>
                                <option>Contract</option>
                            </select>
                        </fieldset>
                        <fieldset className="fieldset">
                            <label className="label mb-2">Application Deadline</label>
                            <input type="datetime-local" name='deadline'
                                className="input w-full outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary" />
                        </fieldset>
                    </div>
                </fieldset>
                {/* Job Description */}
                <fieldset className="fieldset border-base-300 rounded-box border p-4 space-y-4 mb-8">
                    <legend className="fieldset-legend text-2xl">Job Description</legend>
                    <div>
                        <label className="label mb-3">Job Responsibilites</label>
                        <textarea
                            name='responsibilites'
                            className="textarea w-full outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary" placeholder="Responsibilites (separate by comma)" ></textarea>
                    </div>
                    <div>
                        <label className="label mb-3">Job Requirements</label>
                        <textarea
                            name='requirements'
                            className="textarea w-full h-2 outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary" placeholder="Requirements (separate by comma)" ></textarea>
                    </div>
                    <div>
                        <label className="label mb-3">Job Description</label>
                        <textarea
                            name='description'
                            className="textarea w-full h-2 outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary" placeholder="Description" ></textarea>
                    </div>
                </fieldset>
                {/* Job Description */}
                <fieldset className="fieldset border-base-300 rounded-box border p-4 mb-8">
                    <legend className="fieldset-legend text-2xl">Salary Information</legend>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                        <div>
                            <label className="label mb-3">Minimum Salary</label>
                            <input
                                type="text" name='minimum_salary'
                                className="input w-full outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary" placeholder="Minimum Salary" />
                        </div>
                        <div>
                            <label className="label mb-3">Maximum Salary</label>
                            <input
                                type="text" name='maximum_salary'
                                className="input w-full outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary" placeholder="Maximum Salary" />
                        </div>
                        <div>
                            <label className="label mb-3">Currency</label>
                            <select defaultValue="job-type" name='currency'
                                className="select w-full outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary">
                                <option>Select Currency</option>
                                <option>BDT</option>
                                <option>USD</option>
                                <option>EUR</option>
                                <option>Rupee</option>
                            </select>
                        </div>
                    </div>
                </fieldset>
                {/* Company Information */}
                <fieldset className="fieldset border-base-300 rounded-box border p-4 space-y-4 mb-8">
                    <legend className="fieldset-legend text-2xl">Company information</legend>

                    <div>
                        <label className="label mb-2">Company Name</label>
                        <input
                            type="text" name='title'
                            className="input w-full outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary" placeholder="Company Name" />
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                        <div>
                            <label className="label mb-2">Employer Name</label>
                            <input type="text" name='location'
                                className="input w-full outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary" placeholder="Employer Name" />
                        </div>
                        <div>
                            <label className="label mb-2">Employer email</label>
                            <input type="text" name='location'
                                className="input w-full outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary" placeholder="Employer email" />
                        </div>
                    </div>
                </fieldset>
                <input className='btn btn-secondary px-8' type="submit" value="Add" />
            </form>
        </section>
    );
};

export default AddJobs;