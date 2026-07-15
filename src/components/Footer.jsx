import FlexBox from "./containers/FlexBox";

function Footer() {
  return (
    <FlexBox
      justify="center"
      align="center"
      padding="20px"
      background="#353636"
      style={{ color: "white" }}
      height="10px"
    >
      <p>@copy 2026 My Company</p>
    </FlexBox>
  );
}

export default Footer;
