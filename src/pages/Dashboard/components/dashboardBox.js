import  Button  from "@mui/material/Button";
import { HiDotsVertical } from "react-icons/hi";
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useState } from "react";
import { IoIosTimer } from "react-icons/io";

const DashboardBox = (props) =>{

    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const ITEM_HEIGHT = 48;

    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
      setAnchorEl(null);
    };
  

        return(
                    <div 
                        className="dashboardBox" 
                        style={{
                            backgroundImage: `linear-gradient(to right, ${props.color?.[0]}, ${props.color?.[1]})`
                        }}
                        role="region"
                        aria-label="Dashboard statistics box"
                    >

                        {
                            props.grow === true ?
                            <span className="chart" aria-hidden="true"><TrendingUpIcon /></span>
                            :
                            <span className="chart" aria-hidden="true"><TrendingDownIcon /></span>
                        }

                        <div className="d-flex w-100">
                            <div className="col1">
                                <h4 className="text-white mb-0">Total Users</h4>
                                <span className="text-white">277</span>
                            </div>

                            <div className="ms-auto">
                                {
                                props.icon ? 
                                    <span className="icon" aria-hidden="true">
                                        {props.icon? props.icon : ''}
                                    </span>
                                    :
                                    ' '
                                }
                            </div>

                          
                        </div>

                        <div className = "d-flex align-items-center w-100 bottomEle">
                                <h6 className="text-white mb-0 mt-0">Last Month</h6>
                            <div className="ms-auto">
                                <Button 
                                    className="ms-auto toggleIcon" 
                                    onClick={handleClick}
                                    aria-label="Open time period options"
                                    aria-haspopup="true"
                                    aria-expanded={open}
                                >
                                    <HiDotsVertical />
                                </Button>
                                    <Menu
                                            className="dropdown_menu" 
                                            anchorEl={anchorEl}
                                            open={open}
                                            onClose={handleClose}
                                            slotProps={{
                                            paper: {
                                                style: {
                                                maxHeight: ITEM_HEIGHT * 4.5,
                                                width: '20ch',
                                                },
                                            },
                                            list: {
                                                'aria-labelledby': 'long-button',
                                            },
                                            }}
                                        >
                                            
                                            <MenuItem onClick={handleClose}> <IoIosTimer/>  Last Day</MenuItem>
                                            <MenuItem onClick={handleClose}> <IoIosTimer/> Last Week</MenuItem>
                                            <MenuItem onClick={handleClose}><IoIosTimer/> Last Month</MenuItem>
                                            <MenuItem onClick={handleClose}><IoIosTimer/> Last Year</MenuItem>
                                    </Menu>       
                            </div>
                        </div>


                    </div>
        );
}
export default DashboardBox;