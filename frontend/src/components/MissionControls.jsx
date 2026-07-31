export default function MissionControls() {

  const handleClick = (action) => {
    alert(action);
    console.log(action);
  };

  return (
    <div className="panel">

      <h3>Mission Controls</h3>

      <div className="controls">

        <button
          className="controlButton start"
          onClick={() => handleClick("Mission Started")}
        >
          ▶ Start
        </button>

        <button
          className="controlButton pause"
          onClick={() => handleClick("Mission Paused")}
        >
          ⏸ Pause
        </button>

        <button
          className="controlButton resume"
          onClick={() => handleClick("Mission Resumed")}
        >
          ▶ Resume
        </button>

        <button
          className="controlButton rtl"
          onClick={() => handleClick("Return To Launch")}
        >
          🏠 RTL
        </button>

      </div>

    </div>
  );
}