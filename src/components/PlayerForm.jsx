import React, { useState } from "react";

function PlayerForm({ onAddPlayer }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [duration, setDuration] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !score || !duration) return;
    onAddPlayer(name, parseInt(score), parseInt(duration));
    setName("");
    setScore("");
    setDuration("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: "16px" }}>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />
      <input
        type="number"
        placeholder="Duration (mins)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />
      <button type="submit">Add Player</button>
    </form>
  );
}

export default PlayerForm;