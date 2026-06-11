import { useEffect, useState } from 'react'
import './ListProduct.css'
import cross_icon from '../../assets/Admin_Assets/cross_icon.png'

const ListProduct = () => {
  const [allproducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchInfo = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch('http://localhost:4000/allproducts');
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      const data = await response.json();
      setAllProducts(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load products. Make sure your server is running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let isMounted = true;
    const loadProducts = async () => {
      try {
        const response = await fetch('http://localhost:4000/allproducts');
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        if (isMounted) {
          setAllProducts(data);
          setLoading(false);
        }
      } catch (err) {
        console.error(err);
        if (isMounted) {
          setError("Failed to load products. Make sure your server is running.");
          setLoading(false);
        }
      }
    };
    loadProducts();
    return () => {
      isMounted = false;
    };
  }, []);


  const removeProduct = async (id, name) => {
    try {
      const response = await fetch('http://localhost:4000/removeproducts', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: id, name: name })
      });
      const data = await response.json();
      if (data.success) {
        // Optimistically update the UI list
        setAllProducts(prev => prev.filter(product => product.id !== id));
      } else {
        alert("Failed to delete product.");
      }
    } catch (err) {
      console.error(err);
      alert("Error removing product.");
    }
  }

  return (
    <div className="list-product">
      <div className="listproduct-container">
        <h2>All Products List</h2>
        
        {error && (
          <div className="listproduct-error">
            {error}
            <button onClick={fetchInfo} className="retry-btn">Retry</button>
          </div>
        )}

        {loading ? (
          <div className="listproduct-loading">
            <div className="spinner"></div>
            <p>Fetching products...</p>
          </div>
        ) : allproducts.length === 0 ? (
          <div className="listproduct-empty">
            <p>No products found in database.</p>
          </div>
        ) : (
          <div className="listproduct-table-wrapper">
            <table className="listproduct-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Title</th>
                  <th>Old Price</th>
                  <th>New Price</th>
                  <th>Category</th>
                  <th className="text-center">Remove</th>
                </tr>
              </thead>
              <tbody>
                {allproducts.map((product) => (
                  <tr key={product.id} className="listproduct-row">
                    <td>
                      <img 
                        src={product.imageurl} 
                        alt={product.name} 
                        className="listproduct-product-img" 
                      />
                    </td>
                    <td className="product-title-cell">{product.name}</td>
                    <td className="old-price-cell">${product.old_price}</td>
                    <td className="new-price-cell">${product.new_price}</td>
                    <td className="category-cell">
                      <span className={`badge ${product.category}`}>
                        {product.category}
                      </span>
                    </td>
                    <td className="text-center">
                      <img 
                        onClick={() => removeProduct(product.id, product.name)} 
                        src={cross_icon} 
                        alt="Remove" 
                        className="listproduct-remove-icon" 
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default ListProduct
