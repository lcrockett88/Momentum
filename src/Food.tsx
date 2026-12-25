import { Camera, Search, Plus, Apple, Beef } from "lucide-react";
import "./styles.css";

export default function Food() {

  return (
    <div className="app">

      <div className="header">
        <h1>Food</h1>
        <p>Fuel your body</p>
      </div>


      <div className="card">
        <h2>Today's Intake</h2>

        <div className="task">
          <div className="schedule-icon">
            <Beef size={20} />
          </div>

          <div>
            <strong>Protein</strong>
            <small>0 / goal</small>
          </div>
        </div>


        <div className="task">
          <div className="schedule-icon">
            <Apple size={20} />
          </div>

          <div>
            <strong>Calories</strong>
            <small>0 / goal</small>
          </div>
        </div>


        <div className="task">
          <div className="schedule-icon">
            <Apple size={20} />
          </div>

          <div>
            <strong>Sugar</strong>
            <small>Track added sugar</small>
          </div>
        </div>

      </div>


      <div className="card">

        <h2>Add Food</h2>


        <button>
          <Camera size={18} />
          &nbsp; Take Photo
        </button>


        <button>
          <Search size={18} />
          &nbsp; Search Food
        </button>


        <button>
          <Plus size={18} />
          &nbsp; Add Manually
        </button>

      </div>


      <div className="card">

        <h2>Meals</h2>

        <div className="task">
          Breakfast
          <small>Not logged</small>
        </div>

        <div className="task">
          Lunch
          <small>Not logged</small>
        </div>

        <div className="task">
          Dinner
          <small>Not logged</small>
        </div>

        <div className="task">
          Snacks
          <small>Not logged</small>
        </div>

      </div>

    </div>
  );
}
