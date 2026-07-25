class AnomalyDetectionAgent:

    def check(self, telemetry):

        anomaly = {
            "detected": False,
            "type": None,
            "severity": "NONE",
            "reason": "All spacecraft systems operating normally."
        }

        # -----------------------------------
        # Thermal Anomaly
        # -----------------------------------

        if telemetry["temperature"] > 95:

            anomaly = {
                "detected": True,
                "type": "THERMAL_ANOMALY",
                "severity": "HIGH",
                "reason": "Spacecraft temperature exceeded safe operating limit."
            }

        # -----------------------------------
        # Fuel Leak
        # -----------------------------------

        elif (
            telemetry["fuel"] < 8 and
            telemetry["engine_status"] != "OK"
        ):

            anomaly = {
                "detected": True,
                "type": "FUEL_SYSTEM_ANOMALY",
                "severity": "CRITICAL",
                "reason": "Fuel critically low with engine instability."
            }

        # -----------------------------------
        # Power Failure
        # -----------------------------------

        elif telemetry["battery"] < 20:

            anomaly = {
                "detected": True,
                "type": "POWER_SYSTEM_FAILURE",
                "severity": "HIGH",
                "reason": "Battery reserve critically low."
            }

        # -----------------------------------
        # Orbit Decay
        # -----------------------------------

        elif (
            telemetry["mission_phase"] == "ORBIT"
            and telemetry["altitude"] < 385
        ):

            anomaly = {
                "detected": True,
                "type": "ORBIT_DECAY",
                "severity": "MEDIUM",
                "reason": "Orbital altitude below expected threshold."
            }

        # -----------------------------------
        # Unsafe Descent
        # -----------------------------------

        elif (
            telemetry["mission_phase"] == "DESCENT"
            and telemetry["velocity"] > 5
        ):

            anomaly = {
                "detected": True,
                "type": "DESCENT_PROFILE_ANOMALY",
                "severity": "MEDIUM",
                "reason": "Descent velocity exceeds safe profile."
            }

        # -----------------------------------
        # Multiple Critical Conditions
        # -----------------------------------

        if (
            telemetry["fuel"] < 10 and
            telemetry["battery"] < 20 and
            telemetry["temperature"] > 90
        ):

            anomaly = {
                "detected": True,
                "type": "FLIGHT_CRITICAL",
                "severity": "CRITICAL",
                "reason": "Multiple critical spacecraft systems require immediate attention."
            }

        return anomaly