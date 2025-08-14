import AddUser from "./components/AddUser";
import UserList from "./components/UserList";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 ">
      <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Redux  CRUD App
        </h1>
        <AddUser />
        <UserList />
      </div>
    </div>
  );
}
