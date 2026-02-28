import "./App.css";
import Layout from "./components/Layout/Layout";
import About from "./pages/Aboutpage/About";
import Contact from "./pages/Contact/Contact";
import Education from "./pages/Education/Education";
import Internship from "./pages/Internship/Internship";
import Project from "./pages/Projects/Project";
import Techstack from "./pages/Techstack/Techstack";
import ScrollToTop from "react-scroll-to-top";

function App() {
  return (
    <>
      <Layout />
      <div className="container">
        <About />
        <Education />
        <Techstack />
        <Project />
        <Internship />
        <Contact />
      </div>
      <ScrollToTop smooth color="green" />
    </>
  );
}

export default App;
