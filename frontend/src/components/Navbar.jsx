import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {

    const nav = useNavigate();
    const loc = useLocation();

    const [open, setOpen] = useState(false);

    const logout = () => {
        localStorage.removeItem("token");
        nav("/login");
    };

    const active = (path) =>
        loc.pathname === path ? "text-yellow-300" : "hover:text-indigo-200";

    return (

        <div className="sticky top-0 z-50 bg-indigo-700 text-white px-8 py-4 flex justify-between items-center shadow-lg">

            <h1 className="text-2xl font-bold">TaskFlow</h1>
            <div className="relative">

                <div
                    onClick={() => setOpen(!open)}
                    className="w-10 h-10 rounded-full bg-white text-indigo-700 flex items-center justify-center cursor-pointer font-bold">
                    A
                </div>

                {open && (

                    <div className="absolute right-0 mt-2 bg-white text-black rounded-xl shadow-lg w-40 overflow-hidden">

                        <Link
                            to="/profile"
                            className="block px-4 py-2 hover:bg-gray-100">
                            Profile
                        </Link>

                        <Link to="/" className="block px-4 py-2 hover:bg-gray-100">

                            Dashboard
                        </Link>

                        <button
                            onClick={logout}
                            className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                            Logout
                        </button>

                    </div>

                )}

            </div>

        </div>

    );
}
