import { Link } from "react-router";
import Button from "./ui/Button";

const Navbar = () => {
  const dataStr = localStorage.getItem("loggedInUser");
  const userData = dataStr ? JSON.parse(dataStr) : null;

  const onLogout = () => {
    localStorage.removeItem("loggedInUser");
    location.reload();
  }

  return (
    <nav className=" mx-auto mt-4 mb-14 bg-gray-200 rounded-md">
      <ul className="flex items-center justify-between  px-6 py-5 rounded-md mx-2">
        <li className=" duration-200 font-semibold text-2xl nav-link">
          <Link to="/">Home</Link>
        </li>

        {userData?.jwt ?
          (<ul className="flex items-center space-x-6">
            <li className=" duration-200 font-semibold text-2xl nav-link">
              <Link to="/todos">Todos</Link>
            </li>
            <li className=" duration-200 font-semibold text-2xl nav-link">
              <Link to="/profile">Profile</Link>
            </li>
            <li className=" duration-200 font-semibold text-lg">
              <Button onClick={() => onLogout()}>Logout</Button>
            </li>
          </ul>)
          : (<ul className="flex items-center space-x-4">
            <li className=" duration-200 font-semibold text-xl ">
              <Link to="/register">Register</Link>
            </li>
            <li className=" duration-200 font-semibold text-xl ">
              <Link to="/login">Login</Link>
            </li>
          </ul>)}
      </ul>
    </nav>
  );
};

export default Navbar;