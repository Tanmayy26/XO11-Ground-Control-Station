import math
from flask import Flask, jsonify, request
from flask_cors import CORS
import random

app = Flask(__name__)
CORS(app)

latitude = 28.6139
longitude = 77.2090
heading = 0

mission_waypoints = []
current_waypoint = 0


@app.route("/telemetry")
def telemetry():
    global latitude, longitude, heading
    global mission_waypoints, current_waypoint

    # Move drone towards current waypoint
    if current_waypoint < len(mission_waypoints):

        target_lat = mission_waypoints[current_waypoint][0]
        target_lon = mission_waypoints[current_waypoint][1]

        dx = target_lat - latitude
        dy = target_lon - longitude

        distance = math.sqrt(dx * dx + dy * dy)

        if distance < 0.00005:
            current_waypoint += 1
        else:
            step = 0.00002

            latitude += step * dx / distance
            longitude += step * dy / distance

            heading = math.degrees(math.atan2(dy, dx))

    data = {
        "altitude": random.randint(110, 130),
        "speed": random.randint(35, 50),
        "groundSpeed": random.randint(32, 48),
        "battery": random.randint(70, 100),
        "batteryVoltage": round(random.uniform(11.1, 12.6), 2),
        "flightTime": random.randint(15, 45),
        "gps": random.randint(3, 16),
        "flightMode": random.choice([
            "AUTO",
            "MANUAL",
            "RTL",
            "LOITER"
        ]),
        "signal": random.randint(20, 100),
        "latitude": latitude,
        "longitude": longitude,
        "heading": heading
    }

    return jsonify(data)


@app.route("/mission", methods=["POST"])
def mission():
    global mission_waypoints
    global current_waypoint

    mission_waypoints = request.json
    current_waypoint = 0

    print("Mission Received:")
    print(mission_waypoints)

    return jsonify({
        "status": "Mission Stored",
        "waypoints": mission_waypoints
    })


if __name__ == "__main__":
    app.run(debug=True)