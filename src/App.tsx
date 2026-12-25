import { useState } from "react";
import Plan from "./Plan";
import Move from "./Move";
import BottomNav from "./BottomNav";

function App() {
  const [page, setPage] = useState("Plan");

  return (
    <>
      {page === "Plan" && <Plan />}

      {page === "Food" && <div className="app">Food coming next</div>}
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
