import { useState } from 'react'
import './AddProduct.css'
import upload_area from '../../assets/Admin_Assets/upload_area.svg'

const AddProduct = () => {
  const [image, setImage] = useState(false);
  const [productDetails, setProductDetails] = useState({
    name: "",
    category: "women",
    new_price: "",
    old_price: ""
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  const imageHandler = (e) => {
    setImage(e.target.files[0]);
  }

  const changeHandler = (e) => {
    setProductDetails({ ...productDetails, [e.target.name]: e.target.value });
  }

  const addProduct = async () => {
    // Basic validations
    if (!productDetails.name || !productDetails.new_price || !productDetails.old_price) {
      setMessage({ text: "Please fill out all product details.", type: "error" });
      return;
    }
    if (!image) {
      setMessage({ text: "Please upload a product image.", type: "error" });
      return;
    }

    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      let responseData;
      let formData = new FormData();
      formData.append('product', image);

      // Upload image
      const uploadResponse = await fetch('http://localhost:4000/upload', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      });
      responseData = await uploadResponse.json();

      if (responseData.success === 1) {
        // Prepare product object
        const product = {
          ...productDetails,
          imageurl: responseData.imageurl,
          new_price: Number(productDetails.new_price),
          old_price: Number(productDetails.old_price)
        };

        // Save product to database
        const addResponse = await fetch('http://localhost:4000/addproducts', {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(product),
        });
        const addData = await addResponse.json();

        if (addData.success) {
          setMessage({ text: "Product added successfully!", type: "success" });
          // Reset form
          setProductDetails({
            name: "",
            category: "women",
            new_price: "",
            old_price: ""
          });
          setImage(false);
        } else {
          setMessage({ text: addData.message || "Failed to add product. Please try again.", type: "error" });
        }
      } else {
        setMessage({ text: "Image upload failed.", type: "error" });
      }
    } catch (error) {
      console.error(error);
      setMessage({ text: "An error occurred. Please check your backend connection.", type: "error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="add-product">
      <div className="add-product-container">
        <h2>Add New Product</h2>
        
        {message.text && (
          <div className={`message-alert ${message.type}`}>
            {message.text}
          </div>
        )}

        <div className="addproduct-itemfield">
          <label htmlFor="product-name">Product Title</label>
          <input
            value={productDetails.name}
            onChange={changeHandler}
            type="text"
            name="name"
            id="product-name"
            placeholder="Type product name here"
          />
        </div>

        <div className="addproduct-price-row">
          <div className="addproduct-itemfield">
            <label htmlFor="old-price">Price (USD)</label>
            <input
              value={productDetails.old_price}
              onChange={changeHandler}
              type="number"
              name="old_price"
              id="old-price"
              placeholder="e.g. 120"
            />
          </div>
          <div className="addproduct-itemfield">
            <label htmlFor="new-price">Offer Price (USD)</label>
            <input
              value={productDetails.new_price}
              onChange={changeHandler}
              type="number"
              name="new_price"
              id="new-price"
              placeholder="e.g. 85"
            />
          </div>
        </div>

        <div className="addproduct-itemfield">
          <label htmlFor="category">Product Category</label>
          <select
            value={productDetails.category}
            onChange={changeHandler}
            name="category"
            id="category"
            className="add-product-selector"
          >
            <option value="women">Women</option>
            <option value="men">Men</option>
            <option value="kid">Kids</option>
          </select>
        </div>

        <div className="addproduct-itemfield image-upload-section">
          <label htmlFor="file-input">
            Product Image
            <div className="image-upload-wrapper">
              <img
                src={image ? URL.createObjectURL(image) : upload_area}
                alt="Product Preview"
                className={`addproduct-thumbnail-img ${image ? 'uploaded' : ''}`}
              />
              {!image && <span className="upload-tip">Click to choose image</span>}
            </div>
          </label>
          <input
            onChange={imageHandler}
            type="file"
            name="image"
            id="file-input"
            hidden
            accept="image/*"
          />
        </div>

        <button 
          onClick={addProduct} 
          className="addproduct-btn" 
          disabled={loading}
        >
          {loading ? "Adding Product..." : "Add Product"}
        </button>
      </div>
    </div>
  )
}

export default AddProduct
