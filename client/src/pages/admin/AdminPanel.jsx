import React, { useEffect, useState } from "react";
import { FaTrash, FaEdit, FaUserPlus, FaSearch } from "react-icons/fa";
import { userService } from "../../services/userService";
import { authService } from "../../services/authService";

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    mobile: "",
    phone: "",
    age: "",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await userService.getAllUsers();
      // Handle different response structures
      setUsers(response.users || response.data || response);
      setError("");
    } catch (err) {
      console.error("Failed to fetch users", err);
      setError("Failed to fetch users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    // Validate required fields
    if (!newUser.name || !newUser.email || !newUser.password || !newUser.gender) {
      setError("Please fill in all required fields (name, email, password, gender)");
      return;
    }

    try {
      setLoading(true);
      setError("");
      
      const userData = {
        name: newUser.name,
        email: newUser.email,
        password: newUser.password,
        gender: newUser.gender,
        mobile: newUser.mobile || newUser.phone,
        age: newUser.age ? parseInt(newUser.age) : undefined,
      };

      await authService.register(userData);
      
      setNewUser({ 
        name: "", 
        email: "", 
        password: "", 
        gender: "", 
        mobile: "", 
        phone: "", 
        age: "" 
      });
      
      setSuccessMessage("User registered successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
      
      await fetchUsers();
    } catch (err) {
      console.error("Error creating user", err);
      setError(err.response?.data?.message || "Error creating user. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id) => {
    if (!editingUser.name || !editingUser.email) {
      setError("Name and email are required");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const updateData = {
        name: editingUser.name,
        email: editingUser.email,
        mobile: editingUser.mobile,
        age: editingUser.age ? parseInt(editingUser.age) : undefined,
      };

      await userService.updateUserByAdmin(id, updateData);
      
      setEditingUser(null);
      setSuccessMessage("User updated successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
      
      await fetchUsers();
    } catch (err) {
      console.error("Update failed", err);
      setError(err.response?.data?.message || "Update failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      setLoading(true);
      setError("");
      
      await userService.deleteUserByAdmin(id);
      
      setSuccessMessage("User deleted successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
      
      await fetchUsers();
    } catch (err) {
      console.error("Delete failed", err);
      setError(err.response?.data?.message || "Delete failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenderSelect = (gender) => {
    setNewUser({ ...newUser, gender });
  };

  const filteredUsers = users.filter((user) =>
    [user.name, user.email, user.mobile]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-white min-h-screen">
      <h1 className="text-3xl font-bold text-red-600 mb-6">Admin Panel</h1>

      {/* Error/Success Messages */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          {successMessage}
        </div>
      )}

      {/* ➕ New User Form */}
      <div className="bg-orange-100 p-4 rounded-lg mb-6">
        <h2 className="text-xl font-semibold text-orange-700 mb-4 flex items-center gap-2">
          <FaUserPlus /> Register New User
        </h2>
        <div className="grid md:grid-cols-5 gap-4">
          {["name", "email", "mobile", "age", "password"].map((field) => (
            <input
              key={field}
              type={field === "password" ? "password" : field === "age" ? "number" : "text"}
              placeholder={`${field.charAt(0).toUpperCase() + field.slice(1)}${field === 'name' || field === 'email' || field === 'password' ? ' *' : ''}`}
              value={newUser[field]}
              onChange={(e) => setNewUser({ ...newUser, [field]: e.target.value })}
              className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
              disabled={loading}
              required={field === 'name' || field === 'email' || field === 'password'}
            />
          ))}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handleGenderSelect("Male")}
              disabled={loading}
              className={`flex-1 border rounded py-2 transition ${
                newUser.gender === "Male"
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              Male
            </button>
            <button
              type="button"
              onClick={() => handleGenderSelect("Female")}
              disabled={loading}
              className={`flex-1 border rounded py-2 transition ${
                newUser.gender === "Female"
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              Female
            </button>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-2">* Required fields</p>
        <button
          onClick={handleCreate}
          disabled={loading || !newUser.name || !newUser.email || !newUser.password || !newUser.gender}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed transition"
        >
          {loading ? "Registering..." : "Register User"}
        </button>
      </div>

      {/* 🔍 Search */}
      <div className="mb-4 flex items-center gap-2">
        <FaSearch className="text-gray-500" />
        <input
          type="text"
          placeholder="Search by name, email, or mobile..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
      </div>

      {/* 👁️ View & Manage Users */}
      <div className="bg-orange-50 p-4 rounded-lg">
        <h2 className="text-xl font-semibold text-orange-800 mb-4">
          All Users ({filteredUsers.length})
        </h2>
        
        {loading && (
          <div className="text-center py-4">
            <p>Loading users...</p>
          </div>
        )}
        
        {!loading && filteredUsers.length === 0 ? (
          <p className="text-gray-600">No users found.</p>
        ) : (
          !loading && (
            <div className="overflow-x-auto">
              <table className="w-full table-auto text-sm text-left">
                <thead className="bg-orange-200 text-orange-900">
                  <tr>
                    <th className="p-2">Name</th>
                    <th className="p-2">Email</th>
                    <th className="p-2">Mobile</th>
                    <th className="p-2">Age</th>
                    <th className="p-2">Gender</th>
                    <th className="p-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) =>
                    editingUser?._id === user._id ? (
                      <tr key={user._id} className="bg-white border-b">
                        <td className="p-2">
                          <input
                            value={editingUser.name}
                            onChange={(e) =>
                              setEditingUser({ ...editingUser, name: e.target.value })
                            }
                            className="border rounded p-1 w-full"
                            disabled={loading}
                          />
                        </td>
                        <td className="p-2">
                          <input
                            value={editingUser.email}
                            onChange={(e) =>
                              setEditingUser({ ...editingUser, email: e.target.value })
                            }
                            className="border rounded p-1 w-full"
                            disabled={loading}
                          />
                        </td>
                        <td className="p-2">
                          <input
                            value={editingUser.mobile || ""}
                            onChange={(e) =>
                              setEditingUser({ ...editingUser, mobile: e.target.value })
                            }
                            className="border rounded p-1 w-full"
                            disabled={loading}
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            value={editingUser.age || ""}
                            onChange={(e) =>
                              setEditingUser({ ...editingUser, age: e.target.value })
                            }
                            className="border rounded p-1 w-full"
                            disabled={loading}
                          />
                        </td>
                        <td className="p-2">
                          <span className="text-sm text-gray-600">{user.gender || 'N/A'}</span>
                        </td>
                        <td className="p-2 flex gap-2">
                          <button
                            onClick={() => handleUpdate(user._id)}
                            disabled={loading}
                            className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700 disabled:bg-green-400 text-xs"
                          >
                            {loading ? "Saving..." : "Save"}
                          </button>
                          <button
                            onClick={() => setEditingUser(null)}
                            disabled={loading}
                            className="bg-gray-400 text-white px-2 py-1 rounded hover:bg-gray-500 disabled:bg-gray-300 text-xs"
                          >
                            Cancel
                          </button>
                        </td>
                      </tr>
                    ) : (
                      <tr key={user._id} className="bg-white border-b hover:bg-gray-50">
                        <td className="p-2 font-medium">{user.name}</td>
                        <td className="p-2">{user.email}</td>
                        <td className="p-2">{user.mobile || 'N/A'}</td>
                        <td className="p-2">{user.age || 'N/A'}</td>
                        <td className="p-2">{user.gender || 'N/A'}</td>
                        <td className="p-2 flex gap-3">
                          <button
                            onClick={() => setEditingUser(user)}
                            disabled={loading}
                            className="text-blue-600 hover:underline flex items-center gap-1 disabled:text-blue-400"
                          >
                            <FaEdit /> Edit
                          </button>
                          <button
                            onClick={() => handleDelete(user._id)}
                            disabled={loading}
                            className="text-red-600 hover:underline flex items-center gap-1 disabled:text-red-400"
                          >
                            <FaTrash /> Delete
                          </button>
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
