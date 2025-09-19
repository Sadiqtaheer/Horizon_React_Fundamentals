import React from "react";

function ActionButtons({ onSort, onFilter }) {
  return (
    <div style={{ textAlign: "center", margin: "16px" }}>
      <button onClick={onSort}>Sort by Duration</button>
      <button onClick={onFilter}>Top 3 Players</button>
    </div>
  );
}

export default ActionButtons;