import React, { useState, useEffect } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "" });
  const [editId, setEditId] = useState(null);
  const [msg, setMsg] = useState("");

  const user = JSON.parse(localStorage.getItem("loggedInUser"));


  // Load & save
  useEffect(() => {
    setProducts(JSON.parse(localStorage.getItem("products")) || []);
  }, []);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Add / Update
  const save = () => {
    if (!form.name || !form.price) return;

    if (editId) {
      setProducts(products.map(p =>
        p.id === editId ? { ...p, ...form } : p
      ));
      setMsg("Updated!");
      setEditId(null);
    } else {
      setProducts([...products, { id: Date.now(), ...form }]);
      setMsg("Added!");
    }

    setForm({ name: "", price: "" });
    setTimeout(() => setMsg(""), 2000);
  };

  // Delete
  const del = (id) => {
    setProducts(products.filter(p => p.id !== id));
    setMsg("Deleted!");
    setTimeout(() => setMsg(""), 2000);
  };

  // Edit
  const edit = (p) => {
    setForm(p);
    setEditId(p.id);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "/login";
  };

  // Simple styles
  const box = { padding: 20, maxWidth: 400, margin: "auto", fontFamily: "Arial" };
  const input = { margin: 5, padding: 8, width: "100%" };
  const btn = { margin: 5, padding: 8, cursor: "pointer" };

  return (
    <div style={box}>
      <h2>Products</h2>

      {user && (
        <>
          <p>Welcome: {user.email}</p>
          <button onClick={logout} style={{ ...btn, background: "red", color: "#fff" }}>
            Logout
          </button>

          <input
            style={input}
            placeholder="Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
          <input
            style={input}
            placeholder="Price"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
          />

          <button onClick={save} style={{ ...btn, background: "green", color: "#fff" }}>
            {editId ? "Update" : "Add"}
          </button>
        </>
      )}

      {!user && <p>Login to manage products</p>}

      {msg && <p style={{ color: "green" }}>{msg}</p>}

      {products.map(p => (
        <div key={p.id} style={{ borderBottom: "1px solid #ccc", marginTop: 10 }}>
          {p.name} - {p.price} RWF
          {user && (
            <>
              <button onClick={() => edit(p)} style={btn}>Edit</button>
              <button onClick={() => del(p.id)} style={{ ...btn, color: "red" }}>
                Delete
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}