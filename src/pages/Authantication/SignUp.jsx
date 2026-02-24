import Lottie from 'lottie-react';
import React, { useContext } from 'react';
import registerAnimation from '../../assets/animation/register.json';
import { FaEye } from 'react-icons/fa';
import AuthContext from '../../provider/AuthContext';
import Swal from 'sweetalert2';
import { Link, useNavigate } from 'react-router';
import SocialLogin from '../../components/Shared/SocialLogin';
import { motion } from "motion/react";

const SignUp = () => {

    const { createUser } = useContext(AuthContext);

    const navigate = useNavigate();

    const handleSignUp = e => {
        e.preventDefault();

        const form = e.target;
        console.log(form);

        const name = form.name.value;
        const email = form.email.value;
        const password = form.password.value;

        const userInfo = {
            name, email, password
        }
        console.log(userInfo);

        createUser(email, password)
            .then(res => {
                const user = res.user;
                console.log(user);
                Swal.fire({
                    title: "Your Account Register Successfully!",
                    icon: "success",
                    draggable: true
                });
                navigate("/");
            })
            .catch(error => {
                console.log(error);
            })
    }
    return (
        <>
            <div className='py-8 md:py-12'>
                <div className="hero  px-2 md:px-0 md:max-w-11/12 lg:max-w-10/12 mx-auto">
                    <div className="hero-content flex-col lg:flex-row">
                        <div className="flex-1 text-center lg:text-left">
                            <Lottie
                                loop={true}
                                style={{ width: '75%', marginLeft: 'auto', marginRight: 'auto' }}
                                animationData={registerAnimation}></Lottie>
                        </div>
                        <motion.div 
                        animate={{x: [0, 50, 0]}}
                        transition={{duration: 8, repeat: Infinity}}
                        className="flex-1 card bg-base-100 w-full shrink-0 shadow-lg">
                            <div className="card-body">
                                <h3 className='text-center font-semibold text-xl md:text-2xl mb-4 md:mb-6'>Create Your Account</h3>
                                <SocialLogin></SocialLogin>
                                {/* name of each tab group should be unique */}
                                <div className="tabs tabs-box justify-center gap-2 bg-white">
                                    <input type="radio" name="my_tabs_6" className="tab px-4 md:px-8" aria-label="Candidate" defaultChecked />
                                    <div className="tab-content  md:p-6">
                                        <form onSubmit={handleSignUp}>
                                            <fieldset className="fieldset">
                                                <legend className="fieldset-legend">Full Name</legend>
                                                <input type="text" name='name' className="input py-4 outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary w-full" placeholder="Enter your Full Name" />
                                            </fieldset>
                                            <fieldset className="fieldset">
                                                <legend className="fieldset-legend">Email</legend>
                                                <input type="email" name='email' className="input outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary w-full" placeholder="Enter your Email" />
                                            </fieldset>
                                            <fieldset className="fieldset">
                                                <legend className="fieldset-legend">Password</legend>
                                                <div className='relative'>
                                                    <input type="password" name='password' className="input outline-0 border-[#90C67C] focus:shadow-sm shadow-secondary w-full" placeholder="Enter your Password" />
                                                    <span className="absolute top-3 right-4"><FaEye size={20}></FaEye></span>
                                                </div>
                                            </fieldset>
                                            {/* <div><a className="link link-hover">Forgot password?</a></div> */}
                                            <button className="btn btn-secondary btn-sm md:btn-lg w-full mt-6">Sign Up</button>
                                        </form>
                                        <p className='text-center mt-4'>Already have an account <Link className='text-secondary font-bold hover:underline duration-300' to="/sign-in">Sign In</Link></p>
                                    </div>
                                    <input type="radio" name="my_tabs_6" className="tab px-4 md:px-8" aria-label="Employer" />
                                    <div className="tab-content bg-base-100 border-base-300 md:p-6">Tab content 2</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SignUp;