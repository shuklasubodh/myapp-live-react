import { Link } from "react-router-dom";
import FlexBox from "./containers/FlexBox";

const NavBar = () => {
  return (
    <FlexBox
      justify="space-between"
      align="center"
      width="100%"
      padding="0 25px"
      height="70px"
      background="white"
      border="1px solid #ddd"
    >
      {/*Logo  */}
      <FlexBox align="center" flex="1">
        <h2>MyApp</h2>
      </FlexBox>

      {/* Navigation Links */}
      <FlexBox gap="12px" align="center" justify="center" flex="1">
        <Link to="/" style={linkStyle}>
          Home
        </Link>
        <Link to="/gallery" style={linkStyle}>
          Gallery
        </Link>
        <Link to="/Cards" style={linkStyle}>
          Cards
        </Link>
      </FlexBox>

      {/* Actions */}
      <FlexBox gap="12px" align="center" justify="flex-end" flex="1">
        <button style={secondaryButton}>
          <Link to="/Login" style={linkStyle}>
            Login
          </Link>
        </button>
        <button style={primaryButton}>
          <Link to="/Signup" style={linkStyle}>
            Signup
          </Link>
        </button>
      </FlexBox>
    </FlexBox>
  );
};

const linkStyle = {
  textDecoration: "none",
  color: "inherit",
};

const primaryButton = {
  padding: "10px 20px",
  border: "none",
  borderRadius: "5px",
  background: "blue",
  color: "white",
  cursor: "pointer",
};

const secondaryButton = {
  padding: "10px 20px",
  border: "1px solid #ddd",
  borderRadius: "5px",
  background: "white",
  cursor: "pointer",
};

export default NavBar;
