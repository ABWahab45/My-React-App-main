import React, { useState } from "react";
import { Button, TextField, Card, MenuItem } from "@mui/material";

const ProductUpload = () => {
  const [product, setProduct] = useState({
    title: "",
    description: "",
    category: "",
    brand: "",
    price: "",
    discountPrice: "",
    shippingFee: "",
    tax: "",
    tags: "",
    size: [],
    color: [],
    stock: "",
    weight: "",
  });

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState([]);

  const [newCategory, setNewCategory] = useState("");
  const [newBrand, setNewBrand] = useState("");
  const [newSize, setNewSize] = useState("");
  const [newColor, setNewColor] = useState("");

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleAddCategory = () => {
    if (newCategory.trim()) {
      setCategories([...categories, newCategory]);
      setProduct({ ...product, category: newCategory });
      setNewCategory("");
    }
  };

  const handleAddBrand = () => {
    if (newBrand.trim()) {
      setBrands([...brands, newBrand]);
      setProduct({ ...product, brand: newBrand });
      setNewBrand("");
    }
  };

  const handleAddSize = () => {
    if (newSize.trim() && !sizes.includes(newSize)) {
      setSizes([...sizes, newSize]);
      setNewSize("");
    }
  };
  

  const handleAddColor = () => {
    if (newColor.trim()) {
      setColors([...colors, newColor]);
      setProduct({ ...product, color: newColor });
      setNewColor("");
    }
  };

  return (
    <div className="container-fluid" style={{ paddingTop: "80px" }}>
      <div className="mc-card mb-4">
        <div className="mc-breadcrumb">
          <h3 className="mc-breadcrumb-title">Product Upload</h3>
          <ul className="mc-breadcrumb-list">
            <li className="mc-breadcrumb-item"><a href="/">Home</a></li>
            <li className="mc-breadcrumb-item"><a href="/products">Products</a></li>
            <li className="mc-breadcrumb-item">Product Upload</li>
          </ul>
        </div>
      </div>
      <div className="row">
        <div className="col-md-8">
          <Card className="p-4 mb-4">
            <h5 className="mb-3">Basic Information</h5>
            <div className="row g-3">
              <div className="col-md-12">
                <TextField fullWidth label="Product Title" name="title" value={product.title} onChange={handleChange} />
              </div>
              <div className="col-md-12">
                <TextField fullWidth multiline rows={4} label="Description" name="description" value={product.description} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <TextField select fullWidth label="Category" name="category" value={product.category} onChange={handleChange}>
                  {categories.map((cat, i) => (
                    <MenuItem key={i} value={cat}>{cat}</MenuItem>
                  ))}
                </TextField>
              </div>
              <div className="col-md-6">
                <TextField select fullWidth label="Brand" name="brand" value={product.brand} onChange={handleChange}>
                  {brands.map((brand, i) => (
                    <MenuItem key={i} value={brand}>{brand}</MenuItem>
                  ))}
                </TextField>
              </div>
              <div className="col-md-6">
                <TextField fullWidth label="Price" name="price" value={product.price} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <TextField fullWidth label="Discounted Price" name="discountPrice" value={product.discountPrice} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <TextField fullWidth label="Shipping Fee" name="shippingFee" value={product.shippingFee} onChange={handleChange} />
              </div>
              <div className="col-md-6">
                <TextField fullWidth label="Tax" name="tax" value={product.tax} onChange={handleChange} />
              </div>
              <div className="col-md-12">
                <TextField fullWidth multiline rows={4} label="Tags" name="tags" value={product.tags} onChange={handleChange} />
              </div>
            </div>
          </Card>
        </div>

        <div className="col-md-4">
          <Card className="p-3 mb-4">
            <h6 className="mb-3">Organization</h6>
            <div className="d-flex align-items-center gap-2 mb-2">
              <TextField label="Add Category" size="small" fullWidth value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
              <Button variant="contained" onClick={handleAddCategory}>Add</Button>
            </div>
            <div className="d-flex align-items-center gap-2 mb-2">
              <TextField label="Add Brand" size="small" fullWidth value={newBrand} onChange={(e) => setNewBrand(e.target.value)} />
              <Button variant="contained" onClick={handleAddBrand}>Add</Button>
            </div>
            <div className="d-flex align-items-center gap-2 mb-2">
            <TextField
                label="Add Size"
                size="small"
                fullWidth
                value={newSize}
                onChange={(e) => setNewSize(e.target.value)}
            />
            <Button variant="contained" onClick={handleAddSize}>
                Add
            </Button>
            </div>
            <div className="d-flex align-items-center gap-2">
              <TextField label="Add Color" size="small" fullWidth value={newColor} onChange={(e) => setNewColor(e.target.value)} />
              <Button variant="contained" onClick={handleAddColor}>Add</Button>
            </div>
          </Card>

          <Card className="p-3 mb-4">
            <h6 className="mb-3">Specifications</h6>
            <div className="mb-2">
                <label>Select Sizes</label>
                <select
                    multiple
                    className="form-control"
                    value={product.sizes}
                    onChange={(e) =>
                    setProduct({
                        ...product,
                        sizes: Array.from(e.target.selectedOptions, (opt) => opt.value),
                    })
                    }
                >
                    {sizes.map((s, idx) => (
                    <option key={idx} value={s}>
                        {s}
                    </option>
                    ))}
                </select>
                </div>
                <div className="mb-2">
                <label>Select Colors</label>
                <select
                    multiple
                    className="form-control"
                    value={product.colors}
                    onChange={(e) =>
                    setProduct({
                        ...product,
                        colors: Array.from(e.target.selectedOptions, (opt) => opt.value),
                    })
                    }
                >
                    {colors.map((s, idx) => (
                    <option key={idx} value={s}>
                        {s}
                    </option>
                    ))}
                </select>
                </div>  
            <TextField label="Stock" size="small" className="mb-2" fullWidth value={product.stock} onChange={handleChange} name="stock" />
            <TextField label="Weight (kg)" size="small" fullWidth value={product.weight} onChange={handleChange} name="weight" />
          </Card>
        </div>

        <div className="col-12">
        <Card className="p-4">
        <h5 className="mb-3">Media and Published</h5>

        <div className="d-flex flex-wrap gap-3">
            {product.images?.map((img, i) => (
            <div
                key={i}
                className="border rounded d-flex align-items-center justify-content-center"
                style={{
                width: 160,
                height: 160,
                borderStyle: "dashed",
                overflow: "hidden",
                position: "relative",
                }}
            >
                <img
                src={URL.createObjectURL(img)}
                alt={`thumb-${i}`}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
            </div>
            ))}

            {/* Upload Box */}
            <label
            htmlFor="upload-image"
            className="border rounded d-flex align-items-center justify-content-center"
            style={{
                width: 160,
                height: 160,
                borderStyle: "dashed",
                cursor: "pointer",
            }}
            >
            <span>Upload Image</span>
            <input
                type="file"
                id="upload-image"
                style={{ display: "none" }}
                accept="image/*"
                onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                    setProduct((prev) => ({
                    ...prev,
                    images: [...(prev.images || []), file],
                    }));
                }
                }}
            />
            </label>
        </div>

        <Button variant="contained" className="mt-4 w-100">
             Publish And View
        </Button>
        </Card>

        </div>
      </div>
    </div>
  );
};

export default ProductUpload;
