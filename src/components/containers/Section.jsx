import Grid from "./Grid";

const Box = ({ text }) => {
  return (
    <div
      style={{
        padding: "20px",
        background: "#65e3d9",
        color: "white",
        textAlign: "center",
        borderRadius: "10px",
        minWidth: "100px",
        // minHeight: "100px",
      }}
    >
      {text}
    </div>
  );
};
const Box1 = ({ text, color }) => {
  return (
    <div
      style={{
        padding: "20px",
        background: color,
        color: "white",
        textAlign: "center",
        borderRadius: "10px",
        minWidth: "100px",
        // minHeight: "100px",
      }}
    >
      {text}
    </div>
  );
};
function Section() {
  return (
    <>
      <Grid columns="repeat(4,1fr)" gap="40px" margin={"20px 0px"}>
        <Box1 text="Card 1" color="#af4f4f" />
        <Box1 text="Card 2" color="#af4f4f" />
        <Box1 text="Card 3" color="#af4f4f" />
        <Box1 text="Card 4" color="#af4f4f" />
      </Grid>

      <Grid
        // columns="repeat(4,1fr)"
        columns=".5fr 4fr"
        gap="50px"
        // rows="100px 100px 100px 100px"
        justifyItems="center"
        alignItems="center"
      >
        <Box text="Card 1" />
        <Box text="Card 2" />
        <Box text="Card 3" />
        <Box text="Card 4" />
        <Box text="Card 5" />
        <Box text="Card 6" />
      </Grid>
    </>
  );
}

export default Section;
