import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

export default function Signup() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);

    const nav = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        await API.post("/register", { name, email, password });
        nav("/login");
    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-600 to-purple-700">

            <form onSubmit={submit}
                className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-10 w-96">

                <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
                    Create Account
                </h1>


                {/* NAME */}
                <div className="relative mb-4">
                    <FaUser className="absolute left-3 top-4 text-gray-400" />
                    <input
                        placeholder="Name"
                        className="border w-full pl-10 p-3 rounded-lg focus:ring-2 focus:ring-indigo-300"
                        onChange={e => setName(e.target.value)}
                    />
                </div>


                {/* EMAIL */}
                <div className="relative mb-4">
                    <FaEnvelope className="absolute left-3 top-4 text-gray-400" />
                    <input
                        placeholder="Email"
                        className="border w-full pl-10 p-3 rounded-lg focus:ring-2 focus:ring-indigo-300"
                        onChange={e => setEmail(e.target.value)}
                    />
                </div>


                {/* PASSWORD */}
                <div className="relative mb-6">

                    <FaLock className="absolute left-3 top-4 text-gray-400" />

                    <input
                        type={show ? "text" : "password"}
                        placeholder="Password"
                        className="border w-full pl-10 pr-10 p-3 rounded-lg focus:ring-2 focus:ring-indigo-300"
                        onChange={e => setPassword(e.target.value)}
                    />

                    <div
                        onClick={() => setShow(!show)}
                        className="absolute right-3 top-4 cursor-pointer text-gray-400">

                        {show ? <FaEyeSlash /> : <FaEye />}

                    </div>

                </div>


                <button className="bg-indigo-600 hover:bg-indigo-700 text-white w-full py-3 rounded-lg font-semibold shadow">
                    Signup
                </button>

                <p className="text-center mt-5 text-sm">
                    Already account?
                    <Link to="/login" className="text-indigo-600 font-semibold ml-1">
                        Login
                    </Link>
                </p>

            </form>

        </div>

    );
}
