import { Suspense, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

const App = () => {
  const [dateTime, setDateTime] = useState("");
  let counter = 0;
  setInterval(() => {
    setDateTime(new Date().toLocaleString());
    let increment = parseInt(localStorage.getItem("timer")) + 1;
    counter = +1;
    console.log(counter);
    localStorage.setItem("timer", increment);
  }, 1000);
  return (
    <div>
      <Navbar dateTime={dateTime} />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="row justify-content-md-center">
          <Outlet />
        </div>
      </Suspense>
    </div>
  );
};

export default App;
