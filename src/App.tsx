import { useState } from "react";
import Plan from "./Plan";
import Move from "./Move";
import Food from "./Food";
import BottomNav from "./BottomNav";

function App() {
  const [page, setPage] = useState("Plan");

  return (
    <>
      {page === "Plan" && <Plan />}

      {page === "Food" && <Food />}
      {page === "Move" && <Move />}
      {page === "Health" && <div className="app">Health coming next</div>}
      {page === "Progress" && <div className="app">Progress coming next</div>}

      <BottomNav
        current={page}
        onChange={setPage}
      />
    </>
  );
}

export default App;
