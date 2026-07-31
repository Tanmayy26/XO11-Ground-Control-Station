export default function TelemetryCard({ title, value }) {
  const getIcon = () => {
    switch (title) {
      case "Altitude":
        return "🛰";
      case "Speed":
        return "🚀";
      case "Battery":
        return "🔋";
      case "GPS":
        return "📍";
      default:
        return "📊";
    }
  };

  return (
    <div className="card">
      <div className="cardHeader">
        <span className="icon">{getIcon()}</span>
        <h3>{title}</h3>
      </div>

      <h2>{value}</h2>
    </div>
  );
}