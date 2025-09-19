import React, { Component } from "react";

class Header extends Component {
  componentDidMount() {
    console.log("Header Mounted!");
  }

  componentWillUnmount() {
    console.log("Header Unmounted!");
  }

  render() {
    return (
      <header style={{ padding: "16px", textAlign: "center", background: "#1e293b" }}>
        <h1>Horizine Gaming Tournament (Class Component)</h1>
      </header>
    );
  }
}

export default Header;