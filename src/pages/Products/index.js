import React, { useContext, useEffect, useState } from "react";
import { Button, FormControl, MenuItem, Select, Pagination } from "@mui/material";
import { FaEye, FaPencilAlt } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { MyContext } from "../../App";

const sampleProducts = [
  {
    id: 1,
    name: "Casual Leather Jacket",
    description: "Stylish and warm jacket for winter fashion.",
    category: "Winter",
    brand: "ZARA",
    price: 8500,
    stock: 12,
    rating: "4.5 (23)",
    orders: 54,
    sales: 459000,
    image: "https://picsum.photos/id/201/100/100",
  },
  {
    id: 2,
    name: "White Sneakers",
    description: "Comfortable white sneakers with durable sole.",
    category: "Footwear",
    brand: "NIKE",
    price: 6900,
    stock: 8,
    rating: "4.7 (31)",
    orders: 87,
    sales: 600300,
    image: "https://picsum.photos/id/202/100/100",
  },
  {
    id: 3,
    name: "Men's Slim Fit Shirt",
    description: "Formal slim-fit shirt for office wear.",
    category: "Shirts",
    brand: "H&M",
    price: 3200,
    stock: 30,
    rating: "4.2 (14)",
    orders: 34,
    sales: 108800,
    image: "https://picsum.photos/id/203/100/100",
  }
];

const ProductList = () => {
  const context = useContext(MyContext);
  const [showBy, setShowBy] = useState('');
  const [catBy, setCatBy] = useState('');
  const [brandBy, setBrandBy] = useState('');
  const [products, setProducts] = useState(sampleProducts);


  const handleView = (product) => {
    alert(`Viewing product: ${product.name}`);
    // For now, you can simulate a redirect:
    window.location.href = `/products/${product.id}`;
  };
  
  const handleEdit = (product) => {
    alert(`Editing product: ${product.name}`);
    // You could later open a modal or route to an edit page
  };
  
  const handleDelete = (productId) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (confirmDelete) {
      const updatedList = products.filter((item) => item.id !== productId);
      setProducts(updatedList);
    }
  };
  

  useEffect(() => {
    context.setIsHideSidebarAndHeader(false);
    window.scrollTo(0, 0);
  }, [context]);

  return (
    <div className="container-fluid px-4" style={{ paddingTop: "80px" }}>
      {/* Breadcrumb */}
      <div className="mc-card mb-4">
        <div className="mc-breadcrumb">
          <h3 className="mc-breadcrumb-title">Product List</h3>
          <ul className="mc-breadcrumb-list">
            <li className="mc-breadcrumb-item">
              <a href="/">Home</a>
            </li>
            <li className="mc-breadcrumb-item">Product List</li>
          </ul>
        </div>
      </div>

      {/* Filters */}
                          <div className="row">
                      <div className="col-12">
                        <div className="cardFilters d-flex">
                        <div className = "col-md-3">
                                <h4>Show By</h4>
                                <FormControl size="small" className="w-100">
                                <Select
                                    value={showBy}
                                    onChange={(e)=>setShowBy(e.target.value)}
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
                      </div>
                    </div>


      {/* Product Table */}
      <div className="card shadow border-0 p-3">
        <h4 className="mb-3">All Products</h4>
        <div className="table-responsive">
          <table className="table table-bordered align-middle text-center">
            <thead className="table-dark">
              <tr>
                <th>#ID</th>
                <th>Product</th>
                <th>Category</th>
                <th>Brand</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Rating</th>
                <th>Orders</th>
                <th>Sales</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {sampleProducts.map((p) => (
                <tr key={p.id}>
                  <td>#{p.id}</td>
                  <td className="text-start">
                    <div className="d-flex align-items-center gap-2">
                      <img src={p.image} className="rounded" width={50} height={50} alt="product" />
                      <div>
                        <b>{p.name}</b>
                        <div className="small text-muted">{p.description}</div>
                      </div>
                    </div>
                  </td>
                  <td>{p.category}</td>
                  <td>{p.brand}</td>
                  <td>PKR {p.price}</td>
                  <td>{p.stock}</td>
                  <td>{p.rating}</td>
                  <td>{p.orders}</td>
                  <td>PKR {p.sales.toLocaleString()}</td>
                  <td>
                    <div className="actions d-flex align-items-center">
                    <Button className="secondary" color="secondary" onClick={() => handleView(p)}>
                          <FaEye />
                    </Button>
                        <Button className="success" color="success" onClick={() => handleEdit(p)}>
                          <FaPencilAlt />
                        </Button>
                        <Button className="error" color="error" onClick={() => handleDelete(p.id)}>
                          <MdDelete />
                        </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span>Showing 1–3 of 3 products</span>
          <Pagination count={1} color="primary" />
        </div>
      </div>
    </div>
  );
};

export default ProductList;
