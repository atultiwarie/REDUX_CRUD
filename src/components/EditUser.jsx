import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateUser } from "../features/users/usersSlice";

export default function EditUser({ user, closeForm }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const dispatch = useDispatch();

  const handleUpdate = () => {
    if (name && email) {
      dispatch(updateUser({ id: user.id, name, email }));
      closeForm();
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border rounded-lg p-2 flex-1 focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border rounded-lg p-2 flex-1 focus:outline-none focus:ring-2 focus:ring-green-400"
      />
      <button
        onClick={handleUpdate}
        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg"
      >
        Save
      </button>
      <button
        onClick={closeForm}
        className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded-lg"
      >
        Cancel
      </button>
    </div>
  );
}
