import { useContext, useEffect, useState } from "react";
import Logo from "../../assets/images/logo_1.png";
import Pattern from "../../assets/images/pattern.jpg";
import { MyContext } from "../../App";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";

import { FaUserCircle } from "react-icons/fa";
import { IoShieldCheckmarkSharp } from "react-icons/io5";

import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';


const SignUp = () => {

    const [inputIndex, setInputIndex] = useState(null);
    const [isShowPassword, setIsShowPassword] = useState(false);
    const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false);
    const context = useContext(MyContext);


    useEffect(() => {
        context.setIsHideSidebarAndHeader(true);
        window.scrollTo(0, 0);
    }, [context]);


    const focusInput = (index) => {
        setInputIndex(index);
    }

    return (
        <>
            <img src={Pattern} className="loginPattern" alt="" />
            <section className="loginSection signUpSection">
                <div className="row align-items-center justify-content-center">
                    <div className="col-md-4 pe-0">
                        <div className="loginBox">
                            <div className="logo text-center">
                                <img src={Logo} width={'200px'} alt="" />
                                <h5 className="font-weight-bold">Register A New Account</h5>
                            </div>

                            <div className='wrapper mt-3 card border'>
                                <form>

                                    <div className={`form-group position-relative ${inputIndex === 0 && 'focus'}`}>
                                        <span className="icon"><FaUserCircle /></span>
                                        <input type='text' className="form-control" placeholder="Enter Your Name" onFocus={() => focusInput(0)} onBlur={() => setInputIndex(null)} autoFocus />
                                    </div>

                                    <div className={`form-group position-relative ${inputIndex === 1 && 'focus'}`}>
                                        <span className="icon"><MdEmail /></span>
                                        <input type='text' className="form-control" placeholder="Enter Your Email" onFocus={() => focusInput(1)} onBlur={() => setInputIndex(null)} />
                                    </div>
                                    <div className={`form-group position-relative ${inputIndex === 2 && 'focus'}`}>
                                        <span className="icon"><RiLockPasswordFill /></span>
                                        <input type={`${isShowPassword === true ? 'text' : 'password'}`} className="form-control" placeholder="Enter Your Password" onFocus={() => focusInput(2)} onBlur={() => setInputIndex(null)} />
                                        <span className="toggleShowPassword" onClick={() => setIsShowPassword(!isShowPassword)}>
                                            {
                                                isShowPassword === true ? <IoMdEyeOff /> : <IoMdEye />
                                            }

                                        </span>
                                    </div>
                                    <div className={`form-group position-relative ${inputIndex === 3 && 'focus'}`}>
                                        <span className="icon"><IoShieldCheckmarkSharp /></span>
                                        <input type={`${isShowConfirmPassword === true ? 'text' : 'password'}`} className="form-control" placeholder="Confirm Your Password" onFocus={() => focusInput(3)} onBlur={() => setInputIndex(null)} />
                                        <span className="toggleShowPassword" onClick={() => setIsShowConfirmPassword(!isShowConfirmPassword)}>
                                            {
                                                isShowConfirmPassword === true ? <IoMdEyeOff /> : <IoMdEye />
                                            }

                                        </span>
                                    </div>

                                    <FormControlLabel control={<Checkbox />} label="I Agree All Term & Conditions" />

                                    <div className='form-group'>
                                        <Button className="btn-blue btn-lg w-100 btn-big">Sign In</Button>
                                    </div>
                                    <div className='form-group text-center mb-0'>
                                        <div className="d-flex align-items-center justify-content-center or mb-2 mt-3">
                                            <span className="line"></span>
                                            <span className="txt">or</span>
                                            <span className="line"></span>
                                        </div>

                                    </div>
                                </form>

                                <div className='text-center d-block mt-3'>
                                    <span className="text-center">
                                        Don't Have An Account?
                                        <Link to={'/login'} className="link color ms-2">Sign In</Link>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
export default SignUp;