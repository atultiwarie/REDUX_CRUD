import { useSelector, useDispatch } from "react-redux";
import { deleteUser } from "../features/users/usersSlice";
import EditUser from "./EditUser";
import { useState } from "react";

export default function UserList() {
  const users = useSelector((state) => state.users.users);
  const dispatch = useDispatch();
  const [editingId, setEditingId] = useState(null); // track which user is being edited

  return (
    <div>
      {users.length === 0 && (
        <p className="text-gray-500 text-center">No users available</p>
      )}
      {users.map((user) => (
        <div
          key={user.id}
          className="border p-4 rounded-lg shadow-sm mb-4 bg-white"
        >
          {/* Display user info */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold text-gray-800">{user.name}</p>
              <p className="text-gray-600">{user.email}</p>
            </div>
            <div className="flex gap-2 mt-2 sm:mt-0">
              <button
                onClick={() => setEditingId(user.id)}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
              >
                Edit
              </button>
              <button
                onClick={() => dispatch(deleteUser(user.id))}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>

          {/* Edit form in a new row */}
          {editingId === user.id && (
            <div className="mt-4">
              <EditUser user={user} closeForm={() => setEditingId(null)} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
