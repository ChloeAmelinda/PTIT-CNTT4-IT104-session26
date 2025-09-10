// src/pages/Team.tsx
import React from "react";
import { useParams } from "react-router-dom";

const details: Record<string, { name: string; country: string }> = {
    arsenal: { name: "Arsenal", country: "England" },
    barca: { name: "FC Barcelona", country: "Spain" },
    mu: { name: "Manchester United", country: "England" },
};

export default function Team() {
    const { teamId } = useParams<{ teamId: string }>();
    const info = teamId ? details[teamId] : undefined;

    if (!teamId || !info) return <p>Không tìm thấy đội.</p>;

    return (
        <div>
            <h3>{info.name}</h3>
            <p>Quốc gia: {info.country}</p>
            <p>ID: {teamId}</p>
        </div>
    );
}