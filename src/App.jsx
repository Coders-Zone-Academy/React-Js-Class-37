import "./App.css";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import Form from "./components/Form";
import Home from "./components/Home";

const USER_EMAIL = "user@gmail.com";
const USER_PASSWORD = "ABcd12345";

function App() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const login = (input) => {
    if (input.password === USER_PASSWORD && input.email === USER_EMAIL) {
      navigate("/home");
    }
  };

  console.log("re-rendered");

  return (
    <div>
      {pathname === "/" && <h1>Sign in</h1>}
      <Routes>
        <Route path="/" element={<Form login={login} />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
