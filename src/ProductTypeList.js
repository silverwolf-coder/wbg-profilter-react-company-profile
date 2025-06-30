import React, { useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function truncate(text, maxLength) {
  if (!text) return "";
  return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
}

function ProductTypeList() {
  const { typeId } = useParams(); // <- must match Route param!
  const { search } = useLocation();
  const [products, setProducts] = useState([]);
  const typeName = new URLSearchParams(search).get("name") || "Product";
  const navigate = useNavigate();

  useEffect(() => {
    if (!typeId) return;
    fetch(`http://127.0.0.1:8000/api/produk/tipe/${typeId}`)
      .then((res) => res.json())
      .then(setProducts);
  }, [typeId]);

  return (
    <section className="section">
      <div className="container">
        <h3 className="section-title">{typeName} Products</h3>
        <div className="grid">
          {products.length === 0 ? (
            <p>No products found for this type.</p>
          ) : (
            products.map((product, idx) => (
              <div key={idx} className="card">
                <div key={product.id} className="card" onClick={() => navigate(`/products/detail/${product.id}`)} style={{ cursor: "pointer" }}>
                    {/* Display image above title <div className="card-content">*/}
                    <img
                    src={`http://127.0.0.1:8000/api/produk/${product.id}/gambar`}
                    alt={product.nama_produk}
                    style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "10px 10px 0 0", marginBottom: "1rem" }}
                    onError={(e) => { e.target.onerror = null; e.target.src = "/no-image.png"; }} // fallback if needed
                    />
                    <h4>{product.nama_produk}</h4>
                    <p>{truncate(product.deskripsi_produk, 100)}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default ProductTypeList;
