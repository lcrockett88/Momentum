<div className="task movement-row">

  <div className="schedule-icon">
    <Footprints size={20} />
  </div>

  <div className="task-info">
    <strong>Walking Pad</strong>
    <small>Goal: 30 min</small>
  </div>

  <div className="movement-controls">

    <button
      onClick={() =>
        setWalking(Math.max(0, walking - 5))
      }
    >
      -
    </button>

    <strong>
      {walking} min
    </strong>

    <button
      onClick={() =>
        setWalking(walking + 5)
      }
    >
      +
    </button>

  </div>

</div>