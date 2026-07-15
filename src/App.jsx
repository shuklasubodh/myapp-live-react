import FlexBox from "./components/containers/FlexBox";
import Section from "./components/containers/Section";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import SideBar from "./components/SideBar";

function App() {
  return (
    <FlexBox direction="column" height="100vh">
      {/* Header Section */}
      <Header />
      {/* Body Section */}
      <FlexBox grow={1}>
        {/* Side Bar */}
        <SideBar />
        {/* Main Content */}
        {/* Replaces routes and route to display links */}
        <MainContent />
        <Section />
      </FlexBox>
      {/* Footer Section */}
      <Footer />
    </FlexBox>
  );
}

export default App;
