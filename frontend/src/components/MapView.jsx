import { sendMission } from "../services/missionService";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Popup,
  useMapEvents,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import { useState, useEffect } from "react";
import "leaflet/dist/leaflet.css";
import useTelemetry from "../hooks/useTelemetry";

function droneIcon(heading) {
  return L.divIcon({
    className: "drone-marker",
    html: `
      <img
        src="/drone.png"
        style="
          width: 40px;
          height: 40px;
          transform: rotate(${heading}deg);
          transition: transform 0.5s ease;
        "
      />
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
  });
}

// ADD THE NEW FUNCTION HERE ↓↓↓

function waypointIcon(number) {
  return L.divIcon({
    className: "waypoint-icon",

    html: `
      <div style="
        background: #2563eb;
        color: white;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        text-align: center;
        line-height: 28px;
        font-weight: bold;
        border: 2px solid white;
        box-shadow: 0 0 10px rgba(0,0,0,0.4);
      ">
        ${number}
      </div>
    `,

    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

// WaypointSelector starts here ↓↓↓

function WaypointSelector({ setWaypoints }) {
  useMapEvents({
    click(e) {
      setWaypoints((prev) => [...prev, [e.latlng.lat, e.latlng.lng]]);
    },
  });

  return null;
}

function FollowUAV({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position[0] !== 0 && position[1] !== 0) {
      map.panTo(position);
    }
  }, [position, map]);

  return null;
}

export default function MapView() {
  const [waypoints, setWaypoints] = useState([]);
  const [path, setPath] = useState([]);
  const telemetry = useTelemetry();

  const startMission = async () => {

  if (waypoints.length === 0) {
    alert("Please add at least one waypoint.");
    return;
  }

  const result = await sendMission(waypoints);

  if (result) {
    alert("Mission uploaded successfully!");
    console.log(result);
  }
};

  useEffect(() => {
    if (telemetry.latitude !== 0 && telemetry.longitude !== 0) {
      setPath((prev) => {
        const updated = [
          ...prev,
          [telemetry.latitude, telemetry.longitude],
        ];
        return updated.slice(-100);
      });
    }
  }, [telemetry.latitude, telemetry.longitude]);

  const homeIcon = L.divIcon({
  className: "home-marker",
  html: `
    <div style="
      width:18px;
      height:18px;
      background:#22c55e;
      border:3px solid white;
      border-radius:50%;
      box-shadow:0 0 10px rgba(0,0,0,.4);
    "></div>
  `,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});
  const center = [28.6139, 77.2090];

  return (
    <div className="map">
      <button
  className="missionButton"
  onClick={startMission}
>
  Start Mission
</button>
      <MapContainer
        center={center}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={center} icon={homeIcon}>
          <Popup>Home Position</Popup>
        </Marker>

        <FollowUAV
          position={[telemetry.latitude, telemetry.longitude]}
        />

        {telemetry.latitude !== 0 && telemetry.longitude !== 0 && (
          <>
          <Marker
           position={[telemetry.latitude, telemetry.longitude]}
           icon={droneIcon(telemetry.heading)}
          >
              <Popup>UAV</Popup>
            </Marker>

            <Polyline positions={path} color="lime" />
          </>
        )}

        <WaypointSelector setWaypoints={setWaypoints} />

        {waypoints.map((position, index) => (
  <Marker
    key={index}
    position={position}
    icon={waypointIcon(index + 1)}
  >
    <Popup>Waypoint #{index + 1}</Popup>
  </Marker>
))}

        {waypoints.length > 1 && (
          <Polyline positions={waypoints} color="blue" />
        )}
      </MapContainer>
    </div>
  );
}