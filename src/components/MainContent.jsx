import { Route, Routes } from "react-router-dom";
import Home from "../components/Home";
import FlexBox from "./containers/FlexBox";
import Projects from "../components/Projects";
import Dashboard from "../components/Dashboard";

function MainContent() {
  return (
    <FlexBox
      direction="column"
      gap="20px"
      padding="20px"
      background="#91ecf3"
      style={{ color: "black" }}
      grow={1}
    >
      {/* <h1>Main Content</h1> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/dashboard" element={<Dashboard />} />
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
    </FlexBox>
  );
}

export default MainContent;
