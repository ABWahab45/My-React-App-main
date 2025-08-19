import React, { useContext, useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import logo from '../../assets/images/logo_1.png';
import { MdMenuOpen, MdOutlineMenu } from "react-icons/md";
import { IoShieldHalfSharp } from "react-icons/io5";
// import { FaRegBell } from "react-icons/fa6";

import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import PersonAdd from '@mui/icons-material/PersonAdd';
import Logout from '@mui/icons-material/Logout';

// import SearchBox from "../SearchBox";
import { MyContext } from "../../App"; 

const Header = () => {


  const [anchorEl, setAnchorEl] = useState(null);
  const [isOpenNotificationDrop, setisOpenNotificationDrop] = useState(false);
  const openMyAcc = Boolean(anchorEl);
  const openNotifications = Boolean(isOpenNotificationDrop);


  const context = useContext(MyContext);


  const [currentUser, setCurrentUser] = useState(null);

useEffect(() => {
  const user = localStorage.getItem("currentUser");
  if (user) {
    setCurrentUser(JSON.parse(user));
  }
}, []);


  const handleOpenMyAccDrop = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleCloseMyAccDrop = () => {
    setAnchorEl(null);
  };

  // const handleOpenNotificationDrop = () =>{
  //   setisOpenNotificationDrop(true);
  // }
  const handleCloseNotificationsDrop = () =>{
    setisOpenNotificationDrop(false);
  }

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    if (context?.setIsHideSidebarAndHeader) {
      context.setIsHideSidebarAndHeader(true);
    }
    window.location.href = "/login";
  };
  
  if (context.isHideSidebarAndHeader) return null;

  return (
    <header className="d-flex align-items-center shadow-sm">  
      <div className="container-fluid w-100">
        <div className="row align-items-center w-100">
          {/* Logo Wrapper */}
          <div className="col-2 part1">
            <Link to="/" className="d-flex align-items-center logo" style={{ marginLeft: '-20px' }}> 
              {/* <img src={logo} alt="Logo" style={{ height: '60px' }} /> */}
              <img src={logo} alt="Logo" style={{ height: '60px' }} className="mx-auto d-block" />
              {/* <span className="ms-2">IWIZ</span> */}
            </Link>
          </div>

          <div className="col-3 d-flex align-items-center part2">
            <Button className="rounded-circle me-3" onClick={()=>context.setIsToggleSidebar(! context.isToggleSidebar)}style={{ marginLeft: '-60px' }}>
                {
                  context.isToggleSidebar === false ? 
                  <MdMenuOpen /> :
                   <MdOutlineMenu />
                }
            </Button>
            {/* <SearchBox /> */}
          </div>

          <div className="col-7 d-flex align-items-center justify-content-end part3">
            {/* <Button className="rounded-circle me-3" onClick={()=>context.setThemeMode(!context.themeMode)} ><MdOutlineLightMode /></Button> */}
            {/* <Button className="rounded-circle me-3"><IoCartOutline /></Button> */}
            {/* <Button className="rounded-circle me-3"><MdOutlineMailOutline /></Button> */}
          <div className='wrapperDropDown position-relative'>
            {/* <Button className="rounded-circle me-3" onClick={handleOpenNotificationDrop}><FaRegBell /></Button> */}
            <Menu
                anchorEl={isOpenNotificationDrop}
                className='notifications dropdown_list'
                id="notifications"
                open={openNotifications}
                onClose={handleCloseNotificationsDrop}
                onClick={handleCloseNotificationsDrop}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
              >

                  <div className='head ps-3 pb-0'>
                      <h4>Orders (12)   </h4>
                  </div>

                <Divider className = "mb-1" />
                  <div className='scroll'>
                  <MenuItem onClick={handleCloseNotificationsDrop}>
                <div className='d-flex align-items-center'>
                <div>
                <div className="userImg">
                  <span className="rounded-circle">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEvm23oH1Te7VMVabnGjl2BbwdM_M_iIiwPQ&s"
                      alt="User Avatar"
                    />
                  </span>
                </div>
                </div>

                <div className='dropDownInfo'>
                  <h4>
                    <span>
                      <b>Kashi </b>
                      added to his Favourite list
                        <b> Leather Belt steve madden</b>
                    </span>
                    </h4>
                    <p className='text-sky mb-0'>few seconds ago</p>
                </div>
              </div>
                </MenuItem>
                <MenuItem onClick={handleCloseNotificationsDrop}>
                <div className='d-flex align-items-center'>
                <div>
                <div className="userImg">
                  <span className="rounded-circle">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEvm23oH1Te7VMVabnGjl2BbwdM_M_iIiwPQ&s"
                      alt="User Avatar"
                    />
                  </span>
                </div>
                </div>

                <div className='dropDownInfo'>
                  <h4>
                    <span>
                      <b>Kashi </b>
                      added to his Favourite list
                        <b> Leather Belt steve madden</b>
                    </span>
                    </h4>
                    <p className='text-sky mb-0'>few seconds ago</p>
                </div>
              </div>
                </MenuItem>
                <MenuItem onClick={handleCloseNotificationsDrop}>
                <div className='d-flex align-items-center'>
                <div>
                <div className="userImg">
                  <span className="rounded-circle">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEvm23oH1Te7VMVabnGjl2BbwdM_M_iIiwPQ&s"
                      alt="User Avatar"
                    />
                  </span>
                </div>
                </div>

                <div className='dropDownInfo'>
                  <h4>
                    <span>
                      <b>Kashi </b>
                      added to his Favourite list
                        <b> Leather Belt steve madden</b>
                    </span>
                    </h4>
                    <p className='text-sky mb-0'>few seconds ago</p>
                </div>
              </div>
                </MenuItem>
                <MenuItem onClick={handleCloseNotificationsDrop}>
                <div className='d-flex align-items-center'>
                <div>
                <div className="userImg">
                  <span className="rounded-circle">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEvm23oH1Te7VMVabnGjl2BbwdM_M_iIiwPQ&s"
                      alt="User Avatar"
                    />
                  </span>
                </div>
                </div>

                <div className='dropDownInfo'>
                  <h4>
                    <span>
                      <b>Kashi </b>
                      added to his Favourite list
                        <b> Leather Belt steve madden</b>
                    </span>
                    </h4>
                    <p className='text-sky mb-0'>few seconds ago</p>
                </div>
              </div>
                </MenuItem>
                <MenuItem onClick={handleCloseNotificationsDrop}>
                <div className='d-flex align-items-center'>
                <div>
                <div className="userImg">
                  <span className="rounded-circle">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEvm23oH1Te7VMVabnGjl2BbwdM_M_iIiwPQ&s"
                      alt="User Avatar"
                    />
                  </span>
                </div>
                </div>

                <div className='dropDownInfo'>
                  <h4>
                    <span>
                      <b>Kashi </b>
                      added to his Favourite list
                        <b> Leather Belt steve madden</b>
                    </span>
                    </h4>
                    <p className='text-sky mb-0'>few seconds ago</p>
                </div>
              </div>
                </MenuItem>
                <MenuItem onClick={handleCloseNotificationsDrop}>
                <div className='d-flex align-items-center'>
                <div>
                <div className="userImg">
                  <span className="rounded-circle">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEvm23oH1Te7VMVabnGjl2BbwdM_M_iIiwPQ&s"
                      alt="User Avatar"
                    />
                  </span>
                </div>
                </div>

                <div className='dropDownInfo'>
                  <h4>
                    <span>
                      <b>Kashi </b>
                      added to his Favourite list
                        <b> Leather Belt steve madden</b>
                    </span>
                    </h4>
                    <p className='text-sky mb-0'>few seconds ago</p>
                </div>
              </div>
                </MenuItem>
                <MenuItem onClick={handleCloseNotificationsDrop}>
                <div className='d-flex align-items-center'>
                <div>
                <div className="userImg">
                  <span className="rounded-circle">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEvm23oH1Te7VMVabnGjl2BbwdM_M_iIiwPQ&s"
                      alt="User Avatar"
                    />
                  </span>
                </div>
                </div>

                <div className='dropDownInfo'>
                  <h4>
                    <span>
                      <b>Kashi </b>
                      added to his Favourite list
                        <b> Leather Belt steve madden</b>
                    </span>
                    </h4>
                    <p className='text-sky mb-0'>few seconds ago</p>
                </div>
              </div>
                </MenuItem>
                  </div>
                  <div className='ps-3 pe-3 w-100 pt-3 pb-1'>
                  <Button className='btn-blue w-100'>View All Notifications</Button>
                  </div>
              </Menu>
            </div>

                  {
                    !currentUser  ? 
                    <Link to={'/login'}>
                      <Button className='btn-blue btn-lg btn-round'>Sign In</Button> 
                    </Link>
                    :
                    <div className="myAccWrapper">
                    <Button className="myAcc d-flex align-items-center" onClick={handleOpenMyAccDrop}>
                      <div className="userImg">
                        <span className="rounded-circle">
                          <img
                            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEvm23oH1Te7VMVabnGjl2BbwdM_M_iIiwPQ&s"
                            alt="User Avatar"
                          />
                        </span>
                      </div>
                      <div className="userInfo">
                      <h4>{currentUser?.UserInfo?.Name || "Guest"}</h4>
                      <p className="mb-0">{currentUser?.UserInfo?.Username || ""}</p>

                      </div>
                    </Button>
      
                    <Menu
                      anchorEl={anchorEl}
                      id="account-menu"
                      open={openMyAcc}
                      onClose={handleCloseMyAccDrop}
                      onClick={handleCloseMyAccDrop}
                      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    >
      
                      <Divider />
                      <MenuItem onClick={handleCloseMyAccDrop}>
                        <ListItemIcon>
                          <PersonAdd fontSize="small" />
                        </ListItemIcon>
                        My Account
                      </MenuItem>
                      <MenuItem onClick={handleCloseMyAccDrop}>
                        <ListItemIcon>
                          <IoShieldHalfSharp />
                        </ListItemIcon>
                        Reset Password
                      </MenuItem>
                      <MenuItem onClick={handleLogout}>
                        <ListItemIcon>
                          <Logout fontSize="small" />
                        </ListItemIcon>
                        Logout
                      </MenuItem>
                    </Menu>
                  </div> 
                  }
                


          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
