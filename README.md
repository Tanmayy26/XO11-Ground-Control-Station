# XO11 Ground Control Station (GCS)

A modern Ground Control Station (GCS) developed using **React**, **Leaflet**, and **Flask** for UAV mission planning and real-time telemetry monitoring.

---

## Features

### Module 1 – Interactive Map
- Live UAV position tracking
- OpenStreetMap integration
- Home position marker
- Waypoint creation
- Numbered waypoints
- Flight trail visualization
- Rotating UAV icon

### Module 2 – Telemetry Dashboard
- Altitude
- Airspeed
- Ground Speed
- Battery Percentage
- Battery Voltage
- GPS Satellites
- Flight Time
- Flight Mode
- Signal Strength

### Module 3 – Alert System
- Low Battery Warning
- Critical Battery Warning
- GPS Signal Monitoring
- Weak Communication Signal Alerts

### Module 4 – Mission Planning
- Waypoint Mission Planning
- Mission Upload to Backend
- Mission Log
- Export Mission Log
- Mission Control Panel

---

## Tech Stack

### Frontend
- React
- React Leaflet
- JavaScript
- CSS

### Backend
- Flask
- Flask-CORS
- Python

### Map
- OpenStreetMap
- Leaflet

---

## Project Structure

```
XO11-GCS
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
└── backend
    └── app.py
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Tanmayy26/XO11-Ground-Control-Station.git
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
python app.py
```

---

## Future Improvements

- MAVLink Integration
- Real Pixhawk Support
- Mission Save/Load
- 3D Flight Visualization
- Weather Information

---

## Author

**Tanmay Khandelwal**

B.Tech Computer Science Engineering

UPES