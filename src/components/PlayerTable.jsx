import React from "react";

function PlayerTable({ players, onRemove }) {
  return (
    <table border="1" style={{ margin: "16px auto", width: "90%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Score</th>
          <th>Duration</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {players.map((player) => (
          <tr key={player.id}>
            <td>{player.name}</td>
            <td>{player.score}</td>
            <td>{player.duration}</td>
            <td>
              <button onClick={() => onRemove(player.id)}>Remove</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PlayerTable;