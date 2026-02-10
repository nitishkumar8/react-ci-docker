import React from "react";

const Header = ({ name, role }) => {
  return (
    <div style={{ background: "black", color: "white", padding: "10px" }}>
      welcome {name} and {role}
    </div>
  );
};

export default Header;
