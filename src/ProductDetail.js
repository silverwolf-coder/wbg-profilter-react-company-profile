import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const [produk, setProduk] = useState(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/produk/${id}`)
      .then(res => res.json())
      .then(setProduk);
  }, [id]);

  if (!produk) return <div>Loading...</div>;

  return (
    <div style={{ maxWidth: 900, margin: "2rem auto", padding: "2rem", background: "#fff", borderRadius: 12, boxShadow: "0 2px 10px #eee" }}>
      <img
        src={`http://127.0.0.1:8000/api/produk/${id}/gambar`}
        alt={produk.nama_produk}
        style={{ width: 350, height: 220, objectFit: "cover", borderRadius: 8, float: "left", marginRight: 24 }}
      />
      <div style={{ overflow: "hidden" }}>
        <h2 style={{ color: "#25609e" }}>{produk.nama_produk}</h2>
        <div><strong>Code:</strong> {produk.kode_produk}</div>
        <div style={{ margin: "16px 0" }}>
          <strong>Deskripsi :</strong>
          <div dangerouslySetInnerHTML={{ __html: produk.deskripsi_produk }} />
        </div>
        {/* Optionally add features as HTML, or render an array if available */}
        {produk.fitur_produk && (
          <>
            <h4>Features:</h4>
            <ul>
              {produk.fitur_produk.split("\n").map((fitur, idx) =>
                <li key={idx}>{fitur}</li>
              )}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

export default ProductDetail;
