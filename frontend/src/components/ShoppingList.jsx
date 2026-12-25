
import { useEffect, useState } from "react";
import API from "../services/api";

function ShoppingList() {

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    unit: ""
  });

  // 1. Fetch all shopping items
  const fetchItems = async () => {
    try {
      const response = await API.get("/api/shopping");
      setItems(response.data.data);
    } catch (error) {
      console.log("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch items when component loads
  useEffect(() => {
    fetchItems();
  }, []);

  // 2. Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      quantity: "",
      unit: ""
    });

    setEditingId(null);
  };

  // 3. Add or Update shopping item
  const handleSubmit = async (e) => {
    e.preventDefault();

    const shoppingData = {
      ...formData,
      quantity: Number(formData.quantity)
    };

    try {
      if (editingId) {
        await API.put(
          `/api/shopping/${editingId}`,
          shoppingData
        );

        alert("Shopping item updated successfully!");
      } else {
        await API.post("/api/shopping", shoppingData);

        alert("Shopping item added successfully!");
      }

      resetForm();
      fetchItems();

    } catch (error) {
      console.log("Save error:", error);

      alert(
        error.response?.data?.message ||
        "Failed to save shopping item!"
      );
    }
  };

  // 4. Edit shopping item
  const handleEdit = (item) => {
    setEditingId(item._id);

    setFormData({
      name: item.name,
      quantity: String(item.quantity),
      unit: item.unit
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // 5. Delete shopping item
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this item?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/api/shopping/${id}`);

      alert("Shopping item deleted successfully!");

      if (editingId === id) {
        resetForm();
      }

      fetchItems();

    } catch (error) {
      console.log("Delete error:", error);
      alert("Failed to delete shopping item!");
    }
  };

  // 6. Toggle purchased status
  const handleToggle = async (id) => {
    try {
      await API.patch(`/api/shopping/${id}/toggle`);

      fetchItems();

    } catch (error) {
      console.log("Toggle error:", error);
      alert("Failed to update purchase status!");
    }
  };

  // 7. Calculate counts
  const purchasedCount = items.filter(
    (item) => item.purchased
  ).length;

  const pendingCount = items.filter(
    (item) => !item.purchased
  ).length;

  return (
    <div className="bg-white p-6 rounded-xl shadow">

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-green-600">
          Shopping List
        </h2>

        <p className="text-gray-500 mt-1">
          Manage your grocery shopping items.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

        <div className="bg-gray-100 p-4 rounded-lg">
          <p className="text-gray-600">Total Items</p>
          <h3 className="text-2xl font-bold">
            {items.length}
          </h3>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg">
          <p className="text-yellow-700">Pending</p>
          <h3 className="text-2xl font-bold text-yellow-700">
            {pendingCount}
          </h3>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-green-700">Purchased</p>
          <h3 className="text-2xl font-bold text-green-700">
            {purchasedCount}
          </h3>
        </div>

      </div>

      {/* Add / Update Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-8"
      >

        <input
          type="text"
          name="name"
          placeholder="Item name"
          value={formData.name}
          onChange={handleChange}
          required
          className="border p-3 rounded-lg"
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          min="1"
          required
          className="border p-3 rounded-lg"
        />

        <input
          type="text"
          name="unit"
          placeholder="Unit (kg, litre, packet)"
          value={formData.unit}
          onChange={handleChange}
          required
          className="border p-3 rounded-lg"
        />

        <div className="flex gap-2">

          <button
            type="submit"
            className="flex-1 bg-green-600 text-white rounded-lg p-3 hover:bg-green-700"
          >
            {editingId ? "Update" : "Add Item"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-500 text-white px-3 rounded-lg"
            >
              Cancel
            </button>
          )}

        </div>

      </form>

      {/* Shopping Items */}
      <h3 className="text-xl font-bold mb-4">
        My Shopping Items
      </h3>

      {loading ? (
        <p className="text-gray-500">Loading items...</p>
      ) : items.length === 0 ? (
        <p className="bg-gray-50 p-5 rounded-lg text-gray-500">
          Your shopping list is empty.
        </p>
      ) : (

        <div className="space-y-3">

          {items.map((item) => (

            <div
              key={item._id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border p-4 rounded-lg"
            >

              <div>
                <h4
                  className={`font-bold text-lg ${
                    item.purchased
                      ? "line-through text-gray-400"
                      : "text-gray-800"
                  }`}
                >
                  {item.name}
                </h4>

                <p className="text-gray-500">
                  Quantity: {item.quantity} {item.unit}
                </p>

                <span
                  className={`text-sm font-semibold ${
                    item.purchased
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {item.purchased ? "Purchased" : "Pending"}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">

                <button
                  onClick={() => handleToggle(item._id)}
                  className={`px-3 py-2 rounded-lg text-white ${
                    item.purchased
                      ? "bg-yellow-500 hover:bg-yellow-600"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {item.purchased
                    ? "Mark Pending"
                    : "Mark Purchased"}
                </button>

                <button
                  onClick={() => handleEdit(item)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(item._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>
  );
}

export default ShoppingList;
