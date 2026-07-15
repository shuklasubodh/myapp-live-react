import FlexBox from "./containers/FlexBox";

const Box = ({ text }) => {
  return (
    <div
      style={{
        padding: "20px",
        margin: "10px",
        background: "cyan",
        borderRadius: "10px",
        minWidth: "100px",
        minHeight: "100px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        fontSize: "20px",
        height: "50px",
        width: "50px",
      }}
    >
      {text}
    </div>
  );
};

function Cards() {
  return (
    <>
      <FlexBox
        direction="row"
        justify="baseline"
        align="flex-end"
        wrap="wrap"
        gap="10px"
        padding="10px"
        background="transparent"
        borderRadius="40px"
        width="100%"
        // height="auto"
        border="1px solid black"
      >
        <Box text="Card 1" />
        <Box text="Card 2" />
        <Box text="Card 3" />
        <Box text="Card 4" />
      </FlexBox>
    </>
  );
}

export default Cards;
