// src/pages/Teams.tsx
import React from "react";
import { Link, Outlet } from "react-router-dom";

const mockTeams = [
    { id: "arsenal", name: "Arsenal" },
    { id: "barca", name: "FC Barcelona" },
    { id: "mu", name: "Manchester United" },
];

export default function Teams() {
    return (
        <div style={{ padding: 16 }}>
            <h2>Teams</h2>

            {/* danh sách link sang các team cụ thể */}
            <ul style={{ display: "grid", gap: 8 }}>
                {mockTeams.map((t) => (
                    <li key={t.id}>
                        <Link to={t.id}>{t.name}</Link>
                    </li>
                ))}
            </ul>

            <hr />
            {/* Nơi render child route: index hoặc /:teamId */}
            <Outlet />
        </div>
    );
}