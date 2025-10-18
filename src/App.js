
import './App.css';
import "react-toastify/dist/ReactToastify.css";
import {Header} from "./components/header";
import Home from "./pages/home/home.jsx";
import {BrowserRouter as Router,Route,Routes} from "react-router-dom";
import {AddEdit} from "./pages/addedit/AddEdit";
import {ToastContainer} from "react-toastify";




function App() {
  return (
    <Router >
      <Header />
      <ToastContainer />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/add" element={< AddEdit />}></Route>
          <Route path="/update/:id" element={< AddEdit />}></Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
