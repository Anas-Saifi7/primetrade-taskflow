import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function Profile() {

    const [user, setUser] = useState({});

    useEffect(() => {
        API.get("/profile").then(r => setUser(r.data));
    }, []);

    return (

        <div className="bg-gray-100 min-h-screen">

            <Navbar />

            <div className="p-10 flex justify-center">

                <div className="bg-white shadow rounded-2xl p-8 w-96">

                    <h1 className="text-2xl font-bold mb-4">Profile</h1>

                    <p className="mb-2"><b>Name:</b> {user.name}</p>
                    <p><b>Email:</b> {user.email}</p>

                </div>

            </div>

        </div>

    );
}
