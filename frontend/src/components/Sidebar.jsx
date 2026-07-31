import {
  FaTachometerAlt,
  FaMapMarkedAlt,
  FaSatelliteDish,
  FaClipboardList,
  FaCog,
} from "react-icons/fa";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">XO11 GCS</h2>

      <ul>
        <li>
          <FaTachometerAlt /> Dashboard
        </li>

        <li>
          <FaMapMarkedAlt /> Mission Planner
        </li>

        <li>
          <FaSatelliteDish /> Telemetry
        </li>

        <li>
          <FaClipboardList /> Mission Log
        </li>

        <li>
          <FaCog /> Settings
        </li>
      </ul>
    </aside>
  );
}