import React, { useState } from "react";
import Header from "./components/Header";
import PlayerForm from "./components/PlayerForm";
import PlayerTable from "./components/PlayerTable";
import Notification from "./components/Notification";
import ActionButtons from "./components/ActionButtons";

function App() {
  const [players, setPlayers] = useState([
    { id: 1, name: "Steven", score: 95, duration: 45 },
    { id: 2, name: "Amira", score: 88, duration: 52 },
  ]);
  const [notification, setNotification] = useState("");

  const addPlayer = (name, score, duration) => {
    setPlayers([...players, { id: Date.now(), name, score, duration }]);
    setNotification(`${name} added successfully!`);
    setTimeout(() => setNotification(""), 3000);
  };

  const removePlayer = (id) => {
    setPlayers(players.filter((p) => p.id !== id));
    setNotification("Player removed!");
    setTimeout(() => setNotification(""), 3000);
  };

  const sortByDuration = () => {
    setPlayers([...players].sort((a, b) => a.duration - b.duration));
  };

  const filterTopThree = () => {
    setPlayers([...players].sort((a, b) => b.score - a.score).slice(0, 3));
  };

  return (
    <>
      <Header />
      <Notification message={notification} />
      <PlayerForm onAddPlayer={addPlayer} />
      <ActionButtons onSort={sortByDuration} onFilter={filterTopThree} />
      <PlayerTable players={players} onRemove={removePlayer} />
    </>
  );
}

export default App;