import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function Dashboard() {

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    const load = async () => {
        const r = await API.get("/tasks");
        setTasks(r.data);
    };

    useEffect(() => { load() }, []);

    const add = async () => {
        if (!title) return;
        await API.post("/tasks", { title });
        setTitle("");
        load();
    };

    const del = async (id) => {
        if (confirm("Delete task?")) {
            await API.delete("/tasks/" + id);
            load();
        }
    };

    return (

        <div className="bg-gray-100 min-h-screen">

            <Navbar />

            <div className="p-8 max-w-3xl mx-auto">

                <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
                <div className="bg-white rounded-2xl shadow p-5 mb-6 flex gap-3">

                    <input
                        className="border p-3 rounded-lg flex-1"
                        placeholder="New task..."
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                    />

                    <button onClick={add}
                        className="bg-indigo-600 text-white px-6 rounded-lg">
                        Add
                    </button>

                </div>

                {tasks.length === 0 && (
                    <p className="text-gray-500">No tasks yet</p>
                )}

                {tasks.map(t => (

                    <div key={t._id}
                        className="bg-white rounded-xl shadow p-4 mb-3 flex justify-between">

                        <span>{t.title}</span>

                        <button
                            onClick={() => del(t._id)}
                            className="text-red-500 font-semibold">
                            Delete
                        </button>

                    </div>

                ))}

            </div>

        </div>

    );
}
