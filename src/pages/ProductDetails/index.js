import React, { useState } from "react";
import { useParams } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams();

  const product = {
    id: id || 1,
    name: "Formal suits for men wedding slim fit 3 piece dress business party jacket",
    brand: "Ecstasy",
    category: "Men's",
    tags: ["suite", "party", "dress", "smart", "man", "styles"],
    colors: ["red", "blue", "green", "yellow", "purple"],
    sizes: ["sm", "md", "lg", "xl", "xxl"],
    price: 37.0,
    oldPrice: 42.0,
    stock: 68,
    published: "02 Feb 2020",
    images: [
      "https://picsum.photos/seed/thumb4/500/500",
      "https://picsum.photos/seed/thumb1/100/100",
      "https://picsum.photos/seed/thumb2/100/100",
      "https://picsum.photos/seed/thumb3/100/100",
      "https://picsum.photos/seed/thumb4/100/100"
    ],
    description: `This formal 3-piece slim-fit suit is the perfect combination of elegance and confidence. Designed for weddings, business meetings, and evening parties.`
  };

  const [mainImage, setMainImage] = useState(product.images[0]);
  const [reviewText, setReviewText] = useState("");

  const handleReviewSubmit = () => {
    if (reviewText.trim()) {
      alert("Review submitted: " + reviewText);
      setReviewText("");
    }
  };

  return (
    <div className="product-details-wrapper py-5">
      <div className="container">
        <div className="breadcrumb-box mb-4 pt-4">
        <div className="mc-card mb-4">
        <div className="mc-breadcrumb">
          <h3 className="mc-breadcrumb-title">Product View</h3>
          <ul className="mc-breadcrumb-list">
            <li className="mc-breadcrumb-item">
              <a href="/">Home</a>
            </li>
            <li className="mc-breadcrumb-item">Products</li>
          </ul>
          </div>
        </div>
      </div>

        <div className="card p-4 shadow">
          <div className="row">
            <div className="col-md-5">
              <img src={mainImage} alt="Main" className="img-fluid rounded main-image mb-3" />
              <div className="d-flex gap-2">
                {product.images.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`thumb-${idx}`}
                    className="img-thumbnail thumb-image"
                    onClick={() => setMainImage(img)}
                  />
                ))}
              </div>
            </div>

            <div className="col-md-7">
              <h2 className="product-title mb-3">{product.name}</h2>
              <p><strong>Brand:</strong> {product.brand}</p>
              <p><strong>Category:</strong> {product.category}</p>
              <p className="mb-2"><strong>Tags:</strong></p>
              <div className="tag-list mb-3">
                {product.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
              </div>
              <p><strong>Colors:</strong> {product.colors.join(", ")}</p>
              <p><strong>Sizes:</strong> {product.sizes.map(size => (
                <span className="badge bg-secondary me-1" key={size}>{size.toUpperCase()}</span>
              ))}</p>
              <p className="text-success fw-bold">Price: ${product.price.toFixed(2)} <del className="text-danger">${product.oldPrice.toFixed(2)}</del></p>
              <p><strong>Stock:</strong> {product.stock} pieces</p>
              <p><strong>Published:</strong> {product.published}</p>
            </div>

            <div className="col-12 mt-4">
              <h4>Description</h4>
              <p className="description-box p-3 bg-light rounded">{product.description}</p>
            </div>

            <div className="col-12 mt-4">
              <h4>Rating Summary</h4>
              <ul className="rating-list">
                {[5,4,3,2,1].map(star => (
                  <li key={star}><strong>{star} star</strong> <div className="rating-bar"><div className="fill" style={{width: `${star * 20}%`}}></div></div></li>
                ))}
              </ul>
            </div>

            <div className="col-12 mt-4">
              <h4>Customer Reviews</h4>
              <div className="review-box p-3 border rounded">
                <div className="d-flex align-items-center mb-2">
                  <img src="https://i.pravatar.cc/50?img=1" alt="avatar" className="rounded-circle me-2" />
                  <div>
                    <strong>Miron Mahmud</strong>
                    <p className="mb-0 text-muted">25 minutes ago</p>
                  </div>
                </div>
                <div className="text-warning mb-2">★★★★☆</div>
                <p>Really good product. Comfortable and looks premium.</p>
              </div>
            </div>

            <div className="col-12 mt-4">
              <h4>Write a Review</h4>
              <textarea
                className="form-control mb-2"
                placeholder="Write your review here..."
                rows={4}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
              ></textarea>
              <button className="btn btn-primary" onClick={handleReviewSubmit}>Submit Review</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
