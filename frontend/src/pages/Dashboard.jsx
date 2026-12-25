
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";
import ShoppingList from "../components/ShoppingList";

import {
  getExpiryStatus,
  getDaysRemaining
} from "../utils/expiryUtils";

function Dashboard() {
  const navigate = useNavigate();

  const [groceries, setGroceries] = useState([]);
  const [loading, setLoading] = useState(true);

  const [recipes, setRecipes] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [recipeLoading, setRecipeLoading] = useState(false);
  const [recipeError, setRecipeError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    unit: "",
    category: "",
    expiryDate: ""
  });

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  // Fetch groceries
  const fetchGroceries = async () => {
    try {
      const response = await API.get("/api/groceries");
      setGroceries(response.data.data || []);
    } catch (error) {
      console.log("Fetch error:", error);
      alert("Failed to fetch groceries");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGroceries();
  }, []);

  // Generate AI recipes
  const handleGenerateRecipes = async () => {
    setRecipeLoading(true);
    setRecipeError("");
    setRecipes("");
    setIngredients([]);

    try {
      const response = await API.get("/api/recipes");

      setRecipes(response.data.recipes);
      setIngredients(response.data.ingredients || []);

    } catch (error) {
      console.log("Recipe error:", error);

      setRecipeError(
        error.response?.data?.message ||
        "Unable to generate recipes. Please try again."
      );
    } finally {
      setRecipeLoading(false);
    }
  };

  // Handle form changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add or update grocery
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await API.put(`/api/groceries/${editId}`, formData);
        alert("Grocery updated successfully!");
      } else {
        await API.post("/api/groceries", formData);
        alert("Grocery added successfully!");
      }

      setFormData({
        name: "",
        quantity: "",
        unit: "",
        category: "",
        expiryDate: ""
      });

      setEditId(null);
      fetchGroceries();

    } catch (error) {
      console.log(error);
      alert(
        error.response?.data?.message ||
        "Something went wrong"
      );
    }
  };

  // Edit grocery
  const handleEdit = (grocery) => {
    setEditId(grocery._id);

    setFormData({
      name: grocery.name,
      quantity: grocery.quantity,
      unit: grocery.unit,
      category: grocery.category,
      expiryDate: grocery.expiryDate.split("T")[0]
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Delete grocery
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this grocery?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/api/groceries/${id}`);

      alert("Grocery deleted successfully!");
      fetchGroceries();

    } catch (error) {
      console.log(error);
      alert("Failed to delete grocery");
    }
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setEditId(null);

    setFormData({
      name: "",
      quantity: "",
      unit: "",
      category: "",
      expiryDate: ""
    });
  };

  // Search and filter
  const filteredGroceries = groceries.filter((grocery) => {
    const matchesSearch = grocery.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" ||
      grocery.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  // Statistics
  const totalGroceries = groceries.length;

  const freshCount = groceries.filter(
    (item) => getExpiryStatus(item.expiryDate) === "Fresh"
  ).length;

  const expiringCount = groceries.filter(
    (item) => getExpiryStatus(item.expiryDate) === "Expiring Soon"
  ).length;

  const expiredCount = groceries.filter(
    (item) => getExpiryStatus(item.expiryDate) === "Expired"
  ).length;

  // Status styling
  const getStatusColor = (status) => {
    if (status === "Fresh") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Expiring Soon") {
      return "bg-amber-100 text-amber-700";
    }

    return "bg-red-100 text-red-700";
  };

  const inputClass =
    "w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition";

  return (
    <div className="min-h-screen bg-slate-50">

      <div className="max-w-7xl mx-auto px-4 py-6 md:px-8 md:py-8">

        {/* HEADER */}
        <header className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-6 mb-8">

          <div className="flex flex-wrap justify-between items-center gap-4">

            <div>
              <div className="flex items-center gap-2">
                <div className="bg-green-100 text-green-700 p-2 rounded-xl text-xl">
                  🥬
                </div>

                <h1 className="text-2xl md:text-3xl font-extrabold text-green-700">
                  FreshTrack
                </h1>
              </div>

              <p className="text-gray-500 text-sm mt-2">
                Smart Grocery & Food Management System
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="bg-red-50 text-red-600 border border-red-100 px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-red-100 transition"
            >
              ↪ Logout
            </button>

          </div>

        </header>

        {/* WELCOME */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Dashboard Overview
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Manage your groceries and reduce food waste.
          </p>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

          {[
            {
              title: "Total Groceries",
              count: totalGroceries,
              icon: "🛒",
              color: "blue"
            },
            {
              title: "Fresh Items",
              count: freshCount,
              icon: "🥬",
              color: "green"
            },
            {
              title: "Expiring Soon",
              count: expiringCount,
              icon: "⏳",
              color: "amber"
            },
            {
              title: "Expired Items",
              count: expiredCount,
              icon: "⚠️",
              color: "red"
            }
          ].map((item) => {

            const styles = {
              blue: "bg-blue-50 text-blue-700",
              green: "bg-green-50 text-green-700",
              amber: "bg-amber-50 text-amber-700",
              red: "bg-red-50 text-red-700"
            };

            return (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition"
              >

                <div className="flex justify-between items-center">

                  <p className="text-gray-500 text-sm font-medium">
                    {item.title}
                  </p>

                  <span className={`p-3 rounded-xl ${styles[item.color]}`}>
                    {item.icon}
                  </span>

                </div>

                <h3 className="text-3xl font-extrabold text-gray-800 mt-4">
                  {item.count}
                </h3>

              </div>
            );
          })}

        </div>

        {/* ADD GROCERY */}
        <section
          id="grocery-form"
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8"
        >

          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-800">
              {editId ? "✏️ Update Grocery" : "➕ Add New Grocery"}
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Add your grocery details to manage your inventory.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
          >

            <input
              type="text"
              name="name"
              placeholder="Grocery Name"
              value={formData.name}
              onChange={handleChange}
              required
              className={inputClass}
            />

            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="0"
              required
              className={inputClass}
            />

            <input
              type="text"
              name="unit"
              placeholder="Unit (kg, litre, pcs)"
              value={formData.unit}
              onChange={handleChange}
              required
              className={inputClass}
            />

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="">Select Category</option>
              <option value="Dairy">Dairy</option>
              <option value="Fruits">Fruits</option>
              <option value="Vegetables">Vegetables</option>
              <option value="Grains">Grains</option>
              <option value="Snacks">Snacks</option>
              <option value="Other">Other</option>
            </select>

            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              required
              className={inputClass}
            />

            <div className="sm:col-span-2 lg:col-span-5 flex flex-wrap gap-3">

              <button
                type="submit"
                className="bg-green-600 text-white px-7 py-3 rounded-xl font-semibold text-sm hover:bg-green-700 shadow-sm transition"
              >
                {editId ? "Update Grocery" : "+ Add Grocery"}
              </button>

              {editId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="bg-gray-100 text-gray-700 px-7 py-3 rounded-xl font-semibold text-sm hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
              )}

            </div>

          </form>

        </section>

        {/* SEARCH AND FILTER */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">

          <div className="flex items-center gap-2 mb-4">
            <span>🔍</span>
            <h2 className="font-bold text-gray-800">
              Search & Filter
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Search grocery by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={inputClass}
            />

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className={inputClass}
            >
              <option value="All">All Categories</option>
              <option value="Dairy">Dairy</option>
              <option value="Fruits">Fruits</option>
              <option value="Vegetables">Vegetables</option>
              <option value="Grains">Grains</option>
              <option value="Snacks">Snacks</option>
              <option value="Other">Other</option>
            </select>

          </div>

        </section>

        {/* INVENTORY */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">

          <div className="flex justify-between items-center flex-wrap gap-3 mb-5">

            <div>
              <h2 className="text-xl font-bold text-gray-800">
                📦 Grocery Inventory
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                View and manage your grocery items.
              </p>
            </div>

            <span className="bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
              {filteredGroceries.length} Items
            </span>

          </div>

          {loading ? (
            <div className="text-center py-10 text-gray-500">
              Loading groceries...
            </div>
          ) : filteredGroceries.length === 0 ? (

            <div className="text-center py-12 bg-gray-50 rounded-xl">
              <div className="text-4xl mb-3">🛒</div>

              <p className="font-semibold text-gray-700">
                No groceries found
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Add a grocery or change your search filters.
              </p>
            </div>

          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[750px]">

                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
                    <th className="p-4 rounded-l-lg">Grocery</th>
                    <th className="p-4">Quantity</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Expiry Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 rounded-r-lg">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredGroceries.map((grocery) => {

                    const status = getExpiryStatus(
                      grocery.expiryDate
                    );

                    const daysRemaining = getDaysRemaining(
                      grocery.expiryDate
                    );

                    return (
                      <tr
                        key={grocery._id}
                        className="border-b border-gray-100 hover:bg-gray-50 transition"
                      >

                        <td className="p-4 font-semibold text-gray-800">
                          {grocery.name}
                        </td>

                        <td className="p-4 text-gray-600">
                          {grocery.quantity} {grocery.unit}
                        </td>

                        <td className="p-4 text-gray-600">
                          {grocery.category}
                        </td>

                        <td className="p-4 text-gray-600 text-sm">
                          {new Date(
                            grocery.expiryDate
                          ).toLocaleDateString()}
                        </td>

                        <td className="p-4">
                          <span
                            className={`inline-block px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(status)}`}
                          >
                            {status}

                            {status === "Expiring Soon" &&
                              ` · ${daysRemaining} days`}
                          </span>
                        </td>

                        <td className="p-4">
                          <div className="flex gap-2">

                            <button
                              onClick={() => handleEdit(grocery)}
                              className="bg-blue-50 text-blue-600 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-blue-100 transition"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() => handleDelete(grocery._id)}
                              className="bg-red-50 text-red-600 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-red-100 transition"
                            >
                              Delete
                            </button>

                          </div>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>

              </table>

            </div>
          )}

        </section>

        {/* AI RECIPE GENERATOR */}
        <section className="bg-white rounded-2xl border border-purple-100 shadow-sm overflow-hidden mb-8">

          <div className="bg-gradient-to-r from-purple-700 to-indigo-600 p-6 md:p-8 text-white">

            <div className="flex flex-wrap justify-between items-center gap-5">

              <div>
                <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1.5 rounded-full text-xs font-semibold mb-3">
                  ✨ Powered by Gemini AI
                </div>

                <h2 className="text-2xl font-extrabold">
                  AI Recipe Generator
                </h2>

                <p className="text-purple-100 text-sm mt-2 max-w-lg">
                  Discover delicious recipes using ingredients already available in your kitchen.
                </p>
              </div>

              <button
                onClick={handleGenerateRecipes}
                disabled={recipeLoading || groceries.length === 0}
                className="bg-white text-purple-700 px-6 py-3 rounded-xl font-bold text-sm hover:bg-purple-50 disabled:opacity-50 disabled:cursor-not-allowed transition shadow-sm"
              >
                {recipeLoading
                  ? "⏳ Generating..."
                  : "✨ Generate Recipes"}
              </button>

            </div>

          </div>

          <div className="p-6">

            {groceries.length === 0 && (
              <p className="text-amber-700 bg-amber-50 rounded-xl p-4 text-sm">
                Please add groceries before generating recipes.
              </p>
            )}

            {recipeLoading && (
              <div className="text-center py-8">
                <div className="text-4xl mb-3 animate-pulse">
                  🍳
                </div>

                <p className="font-semibold text-purple-700">
                  AI is preparing your recipes...
                </p>

                <p className="text-gray-500 text-sm mt-2">
                  Please wait while Gemini AI processes your ingredients.
                </p>
              </div>
            )}

            {recipeError && (
              <div className="bg-red-50 text-red-700 rounded-xl p-4 text-sm">
                ⚠️ {recipeError}
              </div>
            )}

            {recipes && !recipeLoading && (
              <div>

                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  🍽️ Your Recipe Suggestions
                </h3>

                <p className="text-sm font-semibold text-gray-600 mb-3">
                  Available Ingredients
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {ingredients.map((ingredient, index) => (
                    <span
                      key={index}
                      className="bg-green-50 text-green-700 border border-green-100 px-3 py-2 rounded-full text-xs font-semibold"
                    >
                      ✓ {ingredient}
                    </span>
                  ))}
                </div>

                <div className="bg-purple-50 border border-purple-100 rounded-xl p-5 md:p-6">

                  <div className="whitespace-pre-wrap text-gray-700 leading-7 text-sm md:text-base">
                    {recipes}
                  </div>

                </div>

                <button
                  onClick={handleGenerateRecipes}
                  disabled={recipeLoading}
                  className="mt-5 bg-purple-600 text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-purple-700 transition disabled:opacity-50"
                >
                  ↻ Generate More Recipes
                </button>

              </div>
            )}

            {!recipes && !recipeLoading && !recipeError &&
              groceries.length > 0 && (
                <div className="text-center py-5">
                  <div className="text-4xl mb-3">🥗</div>

                  <p className="font-semibold text-gray-700">
                    Ready to discover something delicious?
                  </p>

                  <p className="text-sm text-gray-500 mt-2">
                    Click Generate Recipes to get AI-powered suggestions.
                  </p>
                </div>
              )}

          </div>

        </section>

        {/* SHOPPING LIST */}
        <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-800">
              🛍️ Shopping List
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Manage your grocery shopping items.
            </p>
          </div>

          <ShoppingList />

        </section>

        {/* FOOTER */}
        <footer className="text-center text-gray-400 text-xs py-8">
          FreshTrack © {new Date().getFullYear()} · Smart Grocery Management
        </footer>

      </div>
    </div>
  );
}

export default Dashboard;
