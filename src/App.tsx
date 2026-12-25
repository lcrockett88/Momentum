import useLocalStorage from "./useLocalStorage";
import Plan from "./Plan";
import Move from "./Move";
import Food from "./Food";
import Health from "./Health";
import Progress from "./Progress";
import BottomNav from "./BottomNav";

function App() {
  const [walking, setWalking] =
  useLocalStorage("walking", 0);

const [mobility, setMobility] =
  useLocalStorage("mobility", 0);

  return (
    <>
      {page === "Plan" && <Plan />}

      {page === "Food" && <Food />}
      {page === "Move" && <Move />}
      {page === "Health" && <Health />}
      {page === "Progress" && <Progress />}

      <BottomNav
        current={page}
        onChange={setPage}
      />
    </>
  );
}

export default App;
