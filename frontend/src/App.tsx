import { useState } from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import NavigationBar from "./components/navigation-bar"
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <NavigationBar></NavigationBar>
      <Routes> 
        <Route path="/" element={<Home></Home>}> </Route>
      </Routes>
    </Router>
  );
}

export default App;
