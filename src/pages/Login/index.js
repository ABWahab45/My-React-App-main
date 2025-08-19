import { useContext, useEffect, useState } from "react";
import Logo from "../../assets/images/logo_1.png";
import Pattern from "../../assets/images/pattern.jpg";
import { MyContext } from "../../App";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import { loginUser } from "../../Api/admin";

const Login = () => {
  const [username, setUsername] = useState(''); 
  const [password, setPassword] = useState('');
  const [inputIndex, setInputIndex] = useState(null);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const context = useContext(MyContext);

  useEffect(() => {
    context.setIsHideSidebarAndHeader(true);
    window.scrollTo(0, 0);

    return () => {
      context.setIsHideSidebarAndHeader(false);
    };
  }, [context]);

  const focusInput = (index) => {
    setInputIndex(index);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
  
    const result = await loginUser({
      username: username,
      password: password
    });
  
    console.log("Login API response:", result);
  
    if (result?.Response?.Code === "200" && result?.Token) {
      localStorage.setItem("currentUser", JSON.stringify(result));
      alert("Login successful!");
      window.location.href = "/dashboard";
    } else {
      alert(result?.Response?.Message || "Invalid Username or Password.");
    }
  };
  
  
  
  

  return (
    <>
      <img src={Pattern} className="loginPattern" alt="" />
      <section className="loginSection">
        <div className="loginBox">
          <div className="logo text-center">
            <img src={Logo} width={'200px'} alt="" />
            <h5 className="font-weight-bold">Login To Website</h5>
          </div>

          <div className='wrapper mt-3 card border'>
            <form onSubmit={handleLogin}>
              <div className={`form-group position-relative ${inputIndex === 0 && 'focus'}`}>
                <span className="icon"><MdEmail /></span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter Your Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onFocus={() => focusInput(0)}
                  onBlur={() => setInputIndex(null)}
                  autoFocus
                />
              </div>

              <div className={`form-group position-relative ${inputIndex === 1 && 'focus'}`}>
                <span className="icon"><RiLockPasswordFill /></span>
                <input
                  type={isShowPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Enter Your Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => focusInput(1)}
                  onBlur={() => setInputIndex(null)}
                />
                <span className="toggleShowPassword" onClick={() => setIsShowPassword(!isShowPassword)}>
                  {isShowPassword ? <IoMdEyeOff /> : <IoMdEye />}
                </span>
              </div>

              <div className='form-group'>
                <Button type="submit" className="btn-blue btn-lg w-100 btn-big">Sign In</Button>
              </div>

            </form>
          </div>

          <div className='wrapper mt-3 card border footer p-3'>
            <span className="text-center">
              Don't Have An Account?
              <Link to={'/signUp'} className="link color ms-2">Register</Link>
            </span>
          </div>
        </div>
      </section>
    </>
  );
};

export default Login;
