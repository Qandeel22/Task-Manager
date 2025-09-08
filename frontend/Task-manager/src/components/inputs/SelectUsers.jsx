import React, { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosinstance";
import { API_PATHS } from "../../utils/apiPath";
import Modal from "../Modal";
import { LuUsers } from "react-icons/lu";

const SelectUsers = ({ selectedUsers, setSelectedUsers }) => {
  // State to store all users fetched from API
  const [allUsers, setAllUsers] = useState([]);

  // State to control modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);

    // Temporary state to manage selected users inside the modal
  const [tempSelectedUsers, setTempSelectedUsers] = useState([]);

  const getAllUsers = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.USERS.GET_ALL_USERS);

     // API returns an object with "usersWithTaskCounts" array
      const payload =
        response?.data?.usersWithTaskCounts ?? response?.data ?? [];

      const usersArray = Array.isArray(payload) ? payload : [];
      setAllUsers(usersArray);
      
// Pre-fill modal checkboxes with already selected users      setTempSelectedUsers(selectedUsers || []);
    } catch (error) {
      console.error("Error fetching users:", error);
      setAllUsers([]);
    }
  };

  const toggleUserSelection = (userId) => {
    setTempSelectedUsers((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const handleAssign = () => {
    setSelectedUsers(tempSelectedUsers);
    setIsModalOpen(false);
  };

  // Avatar fallback: generate avatar if no profileImageUrl
  const avatarFor = (user) =>
    user.profileImageUrl && user.profileImageUrl.trim() !== ""
      ? user.profileImageUrl
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`;

  useEffect(() => {
  // Fetch users whenever modal is opened
    if (isModalOpen) getAllUsers();
  }, [isModalOpen]);

  useEffect(() => {
  // Reset temp state if selectedUsers is cleared
    if (!selectedUsers || selectedUsers.length === 0) {
      setTempSelectedUsers([]);
    }
  }, [selectedUsers]);

  return (
    <div className="space-y-4 mt-2">
      <button className="card-btn" onClick={() => setIsModalOpen(true)}>
        <LuUsers className="text-sm" /> Add Members
      </button>

      {selectedUsers?.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {allUsers
            .filter((u) => selectedUsers.includes(u._id))
            .map((u) => (
              <img
                key={u._id}
                src={avatarFor(u)}
                alt={u.name}
                className="w-8 h-8 rounded-full border"
              />
            ))}
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Select Users"
      >
        <div className="space-y-4 h-[60vh] overflow-y-auto">
          {allUsers.length === 0 && (
            <p className="text-sm text-gray-500">No users found.</p>
          )}

          {allUsers.map((user) => (
            <div
              key={user._id}
              className="flex items-center gap-4 p-3 border-b border-gray-200"
            >
              <img
                src={avatarFor(user)}
                alt={user.name}
                className="w-10 h-10 rounded-full"
              />
              <div className="flex-1">
                <p className="font-medium text-gray-800 dark:text-white">
                  {user.name}
                </p>
                <p className="text-[13px] text-gray-500">{user.email}</p>
              </div>

              <input
                type="checkbox"
                checked={tempSelectedUsers.includes(user._id)}
                onChange={() => toggleUserSelection(user._id)}
                className="w-4 h-4 text-blue-500 bg-gray-100 border-gray-300 rounded-sm outline-none"
              />
            </div>
          ))}
        </div>

        {/* Assign buttons*/}
        <div className="flex justify-end gap-4 p-t-4">
          <button
            className="px-3 py-2 text-sm rounded-md border"
            onClick={() => setIsModalOpen(false)}
          >
            CANCEL
          </button>
          <button className="card-btn-fill" onClick={handleAssign}>
            DONE
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default SelectUsers;
