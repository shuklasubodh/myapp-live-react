import FlexBox from "./containers/FlexBox";

function Header() {
  return (
    <FlexBox
      justify="space-between"
      align="center"
      padding="20px"
      background="#2563eb"
      style={{ color: "white" }}
    >
      <h2>My Application</h2>
      <FlexBox gap="20px">
        <a href="/">Home</a>
        <a href="/Projects">Projects</a>
        <span>profile</span>
        <span>About</span>
      </FlexBox>
    </FlexBox>
  );
}

export default Header;
