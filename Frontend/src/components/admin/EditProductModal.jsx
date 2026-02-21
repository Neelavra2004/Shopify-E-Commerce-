import { useState, useEffect } from "react";
import api from "../../services/api";

const EditProductModal = ({ product, onClose, refresh }) => {
  const [form, setForm] = useState(product);

  useEffect(() => {
    setForm(product);
  }, [product]);

  if (!product) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await api.put(`/products/${product._id}`, form);
    refresh();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      
      <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-xl relative">
        
        <h2 className="text-2xl font-bold mb-4">Edit Product</h2>

        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <form onSubmit={handleUpdate} className="space-y-4">

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Product Name"
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Description"
          />

          <input
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Price"
          />

          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Image URL"
          />

          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Category"
          />

          <input
            name="stock"
            type="number"
            value={form.stock}
            onChange={handleChange}
            className="w-full p-2 border rounded"
            placeholder="Stock"
          />

          <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition">
            Update Product
          </button>

        </form>
      </div>
    </div>
  );
};

export default EditProductModal;