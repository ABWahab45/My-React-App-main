import Button from "@mui/material/Button";
import { FaAngleRight, FaProductHunt } from "react-icons/fa6";
import { MdDashboard, MdMessage, MdSettings } from "react-icons/md";
import { IoMdLogOut } from 'react-icons/io';
import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import { MyContext } from "../../App";

const SideBar = () => {

  const [activeTab, setActiveTab] = useState(0);
  const [isToggleSubmenu, setIsToggleSubmenu] = useState(false);

  const context = useContext(MyContext);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    if (context?.setIsHideSidebarAndHeader) {
      context.setIsHideSidebarAndHeader(true);
    }
    window.location.href = "/login";
  };

  const isOpenSubmenu = (index) => {
    setActiveTab(index);
    setIsToggleSubmenu(!isToggleSubmenu);
  }

  return (
    <>
      <div className="sideBar">
        <ul>
          <li>
            <Link to="/">
              <Button className={`w-100 ${activeTab === 0 ? 'active' : ''}`} onClick={() => isOpenSubmenu(0)}>
                <span className="icon"><MdDashboard /></span>
                Dashboard
                <span className="arrow"><FaAngleRight /></span>
              </Button>
            </Link>
          </li>

          <li>
            <Button className={`w-100 ${activeTab === 1 && isToggleSubmenu === true ? 'active' : ''}`} onClick={() => isOpenSubmenu(1)}>
              <span className="icon"><FaProductHunt /></span>
              Products
              <span className="arrow"><FaAngleRight /></span>
            </Button>
            <div className={`submenuWrapper ${activeTab === 1 && isToggleSubmenu === true ? 'colapse' : 'colapsed'}`}>
              <ul className="submenu">
                <li><Link to="/products">Product List</Link></li>
                <li><Link to="/product/1">Product View</Link></li> {/* Temporary */}
                <li><Link to="/products/uploads">Product Upload</Link></li>
              </ul>
            </div>
          </li>

          {/* <li>
            <Link to="/">
              <Button className={`w-100 ${activeTab===2 ? 'active' : ''}`} onClick={()=>isOpenSubmenu(2)}>
                <span className="icon"><FaCartArrowDown /></span>
                Orders 
                <span className="arrow"><FaAngleRight /></span>
              </Button>
            </Link>
          </li> */}

          <li>
            <Link to="/generatelicense">
              <Button className={`w-100 ${activeTab === 3 ? 'active' : ''}`} onClick={() => isOpenSubmenu(3)}>
                <span className="icon"><MdMessage /></span>
                Generate Licenese
                <span className="arrow"><FaAngleRight /></span>
              </Button>
            </Link>
          </li>
          <li>
            <Link to="/register">
              <Button className={`w-100 ${activeTab === 4 ? 'active' : ''}`} onClick={() => isOpenSubmenu(4)}>
                <span className="icon"><MdMessage /></span>
                User
                <span className="arrow"><FaAngleRight /></span>
              </Button>
            </Link>
          </li>
          <li>
            <Link to="/project">
              <Button className={`w-100 ${activeTab === 5 ? 'active' : ''}`} onClick={() => isOpenSubmenu(5)}>
                <span className="icon"><MdSettings /></span>
                Project Settings
                <span className="arrow"><FaAngleRight /></span>
              </Button>
            </Link>
          </li>

          {/* <li>
            <Link to="/">
              <Button className={`w-100 ${activeTab===4 ? 'active' : ''}`} onClick={()=>isOpenSubmenu(4)}>
                <span className="icon"><FaBell /></span>
                Notification 
                <span className="arrow"><FaAngleRight /></span>
              </Button>
            </Link>
          </li>

          <li>
            <Link to="/">
              <Button className={`w-100 ${activeTab===5 ? 'active' : ''}`} onClick={()=>isOpenSubmenu(5)}>
                <span className="icon"><IoIosSettings /></span>
                Settings 
                <span className="arrow"><FaAngleRight /></span>
              </Button>
            </Link>
          </li>

          <li>
            <Link to="/">
              <Button className={`w-100 ${activeTab===6 ? 'active' : ''}`} onClick={()=>isOpenSubmenu(6)}>
                <span className="icon"><MdDashboard /></span>
                Dashboard 
                <span className="arrow"><FaAngleRight /></span>
              </Button>
            </Link>
          </li>

          <li>
              <Button className={`w-100 ${activeTab===7 ? 'active' : ''}`} onClick={()=>isOpenSubmenu(7)}>
                <span className="icon"><FaProductHunt /></span>
                Products 
                <span className="arrow"><FaAngleRight /></span>
              </Button>
          </li>

          <li>
            <Link to="/">
              <Button className={`w-100 ${activeTab===8 ? 'active' : ''}`} onClick={()=>isOpenSubmenu(8)}>
                <span className="icon"><FaCartArrowDown /></span>
                Orders 
                <span className="arrow"><FaAngleRight /></span>
              </Button>
            </Link>
          </li>

          <li>
            <Link to="/">
              <Button className={`w-100 ${activeTab===9 ? 'active' : ''}`} onClick={()=>isOpenSubmenu(9)}>
                <span className="icon"><MdMessage /></span>
                Messages 
                <span className="arrow"><FaAngleRight /></span>
              </Button>
            </Link>
          </li>

          <li>
            <Link to="/">
              <Button className={`w-100 ${activeTab===10 ? 'active' : ''}`} onClick={()=>isOpenSubmenu(10)}>
                <span className="icon"><FaBell /></span>
                Notification 
                <span className="arrow"><FaAngleRight /></span>
              </Button>
            </Link>
          </li>

          <li>
            <Link to="/">
              <Button className={`w-100 ${activeTab===11 ? 'active' : ''}`} onClick={()=>isOpenSubmenu(11)}>
                <span className="icon"><IoIosSettings /></span>
                Settings 
                <span className="arrow"><FaAngleRight /></span>
              </Button>
            </Link>
          </li> */}
        </ul>
        <br />

        <div className="logoutWrapper">
          <div className="logoutBox">
            <Button variant="contained" onClick={handleLogout}><IoMdLogOut /> Logout</Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SideBar;
