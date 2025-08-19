import { IoMdCart } from "react-icons/io";
import  Button  from "@mui/material/Button";
import { HiDotsVertical } from "react-icons/hi";
import DashboardBox from "./components/dashboardBox";
import { FaEye, FaPencilAlt, FaUserCircle } from "react-icons/fa";
import { MdDelete, MdShoppingBag } from "react-icons/md";
import { GiStarsStack } from "react-icons/gi";
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useContext, useState, useEffect } from "react";
import { IoIosTimer } from "react-icons/io";
import { Chart } from "react-google-charts";

import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Pagination from '@mui/material/Pagination';
import { MyContext } from "../../App";



const productData = [
    {
      id: 1,
      name: "Premium Cotton T-Shirt",
      description: "Soft, breathable and stretchable cotton perfect for daily wear.",
      category: "MAN",
      brand: "NIKE",
      price: 3000,
      stock: 45,
      rating: "4.5 (16)",
      orders: 400,
      sales: 4000000,
      image: "https://picsum.photos/id/101/400/400",
    },
    {
      id: 2,
      name: "Casual White Sneakers",
      description: "Comfortable everyday wear shoes with soft sole and breathable material.",
      category: "SHOES",
      brand: "ADIDAS",
      price: 5500,
      stock: 30,
      rating: "4.8 (32)",
      orders: 250,
      sales: 1375000,
      image: "https://picsum.photos/id/102/400/400",
    },
    {
      id: 3,
      name: "Men's Slim Fit Jeans",
      description: "Stretchable denim with long-lasting durability and modern cut.",
      category: "BOTTOMS",
      brand: "LEVI'S",
      price: 4200,
      stock: 70,
      rating: "4.2 (10)",
      orders: 180,
      sales: 756000,
      image: "https://picsum.photos/id/103/400/400",
    },
    {
      id: 4,
      name: "Digital Wrist Watch",
      description: "Waterproof and durable with customizable digital interface.",
      category: "ACCESSORIES",
      brand: "CASIO",
      price: 6200,
      stock: 15,
      rating: "4.7 (14)",
      orders: 90,
      sales: 558000,
      image: "https://picsum.photos/id/104/400/400",
    },
    {
      id: 5,
      name: "Leather Formal Shoes",
      description: "Elegant and professional with premium quality leather finish.",
      category: "FOOTWEAR",
      brand: "CLARKS",
      price: 7500,
      stock: 25,
      rating: "4.3 (22)",
      orders: 110,
      sales: 825000,
      image: "https://picsum.photos/id/105/400/400",
    },
    {
      id: 6,
      name: "Winter Hoodie Jacket",
      description: "Warm and stylish hoodie with inner fleece lining and hood.",
      category: "WINTER",
      brand: "PUMA",
      price: 4500,
      stock: 40,
      rating: "4.6 (19)",
      orders: 170,
      sales: 765000,
      image: "https://picsum.photos/id/106/400/400",
    },
    {
      id: 7,
      name: "Stylish Round Sunglasses",
      description: "UV protected lenses with retro round metal frame.",
      category: "ACCESSORIES",
      brand: "RAYBAN",
      price: 3200,
      stock: 55,
      rating: "4.9 (21)",
      orders: 300,
      sales: 960000,
      image: "https://picsum.photos/id/107/400/400",
    },
    {
      id: 8,
      name: "Men’s Cargo Pants",
      description: "Comfortable multi-pocket pants with tactical design.",
      category: "BOTTOMS",
      brand: "ZARA",
      price: 4100,
      stock: 38,
      rating: "4.2 (17)",
      orders: 95,
      sales: 389500,
      image: "https://picsum.photos/id/108/400/400",
    },
    {
      id: 9,
      name: "Formal Cotton Shirt",
      description: "Office wear cotton shirt with premium buttons and cuffs.",
      category: "MAN",
      brand: "H&M",
      price: 2800,
      stock: 65,
      rating: "4.4 (11)",
      orders: 120,
      sales: 336000,
      image: "https://picsum.photos/id/109/400/400",
    },
    {
      id: 10,
      name: "Sporty Track Suit",
      description: "Flexible and breathable fabric ideal for workout and training.",
      category: "SPORTS",
      brand: "REEBOK",
      price: 6000,
      stock: 20,
      rating: "4.6 (18)",
      orders: 80,
      sales: 480000,
      image: "https://picsum.photos/id/110/400/400",
    },
    {
      id: 11,
      name: "Silk Party Shirt",
      description: "Elegant silk shirt for formal and wedding occasions.",
      category: "FASHION",
      brand: "GUCCI",
      price: 8500,
      stock: 12,
      rating: "4.9 (30)",
      orders: 60,
      sales: 510000,
      image: "https://picsum.photos/id/111/400/400",
    },
    {
      id: 12,
      name: "Basic Cotton Shorts",
      description: "Lightweight and breathable fabric, perfect for summer.",
      category: "BOTTOMS",
      brand: "ADIDAS",
      price: 2500,
      stock: 100,
      rating: "4.3 (20)",
      orders: 90,
      sales: 225000,
      image: "https://picsum.photos/id/112/400/400",
    },
    {
      id: 13,
      name: "Full Sleeve T-Shirt",
      description: "Stylish and minimal with comfortable neckline and full sleeves.",
      category: "MAN",
      brand: "UNIQLO",
      price: 2700,
      stock: 70,
      rating: "4.1 (12)",
      orders: 110,
      sales: 297000,
      image: "https://picsum.photos/id/113/400/400",
    },
    {
      id: 14,
      name: "Printed Graphic Hoodie",
      description: "Trendy hoodie with bold prints and kangaroo pockets.",
      category: "WINTER",
      brand: "ZARA",
      price: 4900,
      stock: 22,
      rating: "4.8 (25)",
      orders: 130,
      sales: 637000,
      image: "https://picsum.photos/id/114/400/400",
    },
    {
      id: 15,
      name: "Classic Blue Jeans",
      description: "Timeless design with excellent fit and lasting quality.",
      category: "BOTTOMS",
      brand: "LEVI'S",
      price: 4300,
      stock: 48,
      rating: "4.5 (19)",
      orders: 140,
      sales: 602000,
      image: "https://picsum.photos/id/115/400/400",
    }
  ];
  
  
  

export const data = [
    ["Year", "Sales", "Expenses"],
    ["2013", 1000, 400],
    ["2014", 1170, 460],
    ["2015", 660, 1120],
    ["2016", 1030, 540],
];

export const options = {
    'backgroundColor' : 'transparent',
    'chartArea' : { 'width' : '100%' , 'height' : '100%' },
}


const Dashboard = ()=>{

    const [anchorEl, setAnchorEl] = useState(null);
    const [showBy, setshowBy]  = useState('');
    const [brandBy, setBrandBy]  = useState('');
    const [catBy, setCatBy]  = useState('');
 
        const open = Boolean(anchorEl);
    
        const ITEM_HEIGHT = 48;

        const context = useContext(MyContext);

        useEffect(()=>{
            context.setIsHideSidebarAndHeader(false);
            window.scrollTo(0,0);
        },[context])
    
        const handleClick = (event) => {
          setAnchorEl(event.currentTarget);
        };
        const handleClose = () => {
          setAnchorEl(null);
        };



    return (
        <>
            <div className="right-content w-100">
                <div className="row dashboardBoxWrapperRow">
                    <div className="col-md-8">
                        <div className="dashboardBoxWrapper d-flex">
                            <DashboardBox color = {["#1da256", "#48d483"]} icon = {<FaUserCircle />} grow = {true}/>
                            <DashboardBox color = {["#c012e2", "#eb64fe"]} icon = {<IoMdCart />}/>
                            <DashboardBox color = {["#2c78ef", "#60aff5"]} icon = {<MdShoppingBag />}/>
                            <DashboardBox color = {["#e1950e", "#f3cd29"]} icon = {<GiStarsStack />}/> 
                        </div>
                    </div>

                    <div className="col-md-4 ps-0">
                        <div className="box graphBox">
                            
                        <div className = "d-flex align-items-center w-100 bottomEle">
                                <h6 className="text-white mb-0 mt-0">Total Sales</h6>
                            <div className="ms-auto">
                                <Button className="ms-auto toggleIcon" onClick={handleClick}><HiDotsVertical /></Button>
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

                                <h3 className="text-white font-weight-bold">$3,787,689.00</h3>
                                <p>$3,578.90 In Last Month</p>


                                <Chart
                                chartType = "PieChart"
                                width = "100%"
                                height = "170px"
                                data = {data}
                                options = {options}
                                />

                        </div>
                    </div>


                </div>

                <div className="card shadow border-0 p-3 mt-4">
                        <h3 className="hd">Best Selling Product</h3>



                        <div className = "row cardFilters mt-3">
                            <div className = "col-md-3">
                                <h4>Show By</h4>
                                <FormControl size="small" className="w-100">
                                <Select
                                    value={showBy}
                                    onChange={(e)=>setshowBy(e.target.value)}
                                    displayEmpty
                                    inputProps={{ 'aria-label': 'Without label' }}
                                    labelId="demo-select-small-label"
                                    className="w-100"
                                    >
                                    <MenuItem value="">
                                        <em>None</em>
                                    </MenuItem>
                                    <MenuItem value={10}>Ten</MenuItem>
                                    <MenuItem value={20}>Twenty</MenuItem>
                                    <MenuItem value={30}>Thirty</MenuItem>
                                </Select>
                                </FormControl>
                            </div>

                            <div className = "col-md-3">
                                <h4>Category By</h4>
                                <FormControl size="small" className="w-100" >
                                <Select
                                    value={catBy}
                                    onChange={(e)=>setCatBy(e.target.value)}
                                    displayEmpty
                                    inputProps={{ 'aria-label': 'Without label' }}
                                    labelId="demo-select-small-label"
                                    className="w-100"
                                    >
                                    <MenuItem value="">
                                        <em>None</em>
                                    </MenuItem>
                                    <MenuItem value={10}>Ten</MenuItem>
                                    <MenuItem value={20}>Twenty</MenuItem>
                                    <MenuItem value={30}>Thirty</MenuItem>
                                </Select>
                                </FormControl>
                            </div>

                            <div className = "col-md-3">
                                <h4>Brand By</h4>
                                <FormControl size="small" className="w-100" >
                                <Select
                                    value={brandBy}
                                    onChange={(e)=>setBrandBy(e.target.value)}
                                    displayEmpty
                                    inputProps={{ 'aria-label': 'Without label' }}
                                    labelId="demo-select-small-label"
                                    className="w-100"
                                    >
                                    <MenuItem value="">
                                        <em>None</em>
                                    </MenuItem>
                                    <MenuItem value={10}>Ten</MenuItem>
                                    <MenuItem value={20}>Twenty</MenuItem>
                                    <MenuItem value={30}>Thirty</MenuItem>
                                </Select>
                                </FormControl>
                            </div>
                        </div>

                        <div className="table-responsive mt-3">
                            <table className="table table-bordered v-align">
                                <thead className="table-dark">
                                    <tr>
                                    <th>UID</th>
                                    <th style={{width: '300px'}}>PRODUCT</th>
                                    <th>CATEGORY</th>
                                    <th>BRAND</th>
                                    <th>PRICE</th>
                                    <th>STOCK</th>
                                    <th>RATING</th>
                                    <th>ORDER</th>
                                    <th>SALES</th>
                                    <th>ACTION</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {productData.map((product) => (
                                        <tr key={product.id}>
                                        <td>#{product.id}</td>
                                        <td>
                                            <div className="d-flex align-items-center productBox">
                                                <div className ="imgWrapper">
                                                    <div className="img">
                                                        <img className="w-100" alt={product.name} src={product.image} />
                                                    </div>
                                                </div>
                                                <div className="info ps-2">
                                                        <h6>{product.name}</h6>
                                                        <p>{product.description}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>{product.category}</td>
                                        <td>{product.brand}</td>
                                        <td>
                                            <div style={{width:'100px'}}>
                                                <del className="old">PKR: {product.price}</del> 
                                                <span className="new text-danger">PKR: {product.price}</span> 
                                            </div>
                                        </td>
                                        <td>{product.stock}</td>
                                        <td>{product.rating}</td>
                                        <td>{product.orders}</td>
                                        <td>PKR: {product.sales}</td>
                                        <td>
                                            <div className="actions d-flex align-items-center">
                                            <Button className="secondary" color="secondary" aria-label="View product details"><FaEye /></Button>
                                            <Button className="success" color="success" aria-label="Edit product details"><FaPencilAlt /></Button>
                                            <Button className="error" color="error" aria-label="Delete product"><MdDelete /></Button>
                                            </div>
                                        </td>
                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                            <div className="d-flex tableFooter">
                                <p>showing <b>12</b> of <b>60</b> results</p>
                                <Pagination count={10} color="primary" className="pagination" 
                                showFirstButton showLastButton />
                            </div>
                        </div>
                </div>
            </div>
        </>
    );
}
export default Dashboard;