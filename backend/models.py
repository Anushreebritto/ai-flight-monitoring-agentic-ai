class MonitoringAgent:

    def check(self, data):

        alerts = []

        # --------------------------------
        # Fuel
        # --------------------------------

        if data["fuel"] < 25:
            alerts.append("LOW_FUEL_WARNING")

        if data["fuel"] < 10:
            alerts.append("CRITICAL_FUEL_LEVEL")

        # --------------------------------
        # Temperature
        # --------------------------------

        if data["temperature"] > 80:
            alerts.append("HIGH_TEMPERATURE_WARNING")

        if data["temperature"] > 95:
            alerts.append("THERMAL_CRITICAL")

        # --------------------------------
        # Velocity
        # --------------------------------

        if data["velocity"] > 8.2:
            alerts.append("HIGH_VELOCITY_WARNING")

        # --------------------------------
        # Battery
        # --------------------------------

        if data["battery"] < 35:
            alerts.append("LOW_BATTERY_WARNING")

        if data["battery"] < 20:
            alerts.append("CRITICAL_BATTERY_LEVEL")

        # --------------------------------
        # Engine
        # --------------------------------

        if data["engine_status"] == "WARNING":
            alerts.append("ENGINE_WARNING")

        if data["engine_status"] == "CRITICAL":
            alerts.append("ENGINE_FAILURE")

        # --------------------------------
        # Mission Phase Checks
        # --------------------------------

        if (
            data["mission_phase"] == "ORBIT"
            and data["altitude"] < 380
        ):
            alerts.append("ORBIT_DECAY_WARNING")

        if (
            data["mission_phase"] == "DESCENT"
            and data["velocity"] > 4
        ):
            alerts.append("DESCENT_SPEED_HIGH")

        return alerts


class DecisionAgent:

    def decide(self, alerts, anomaly_result, ml_prediction):

        # -----------------------------
        # ML Prediction
        # -----------------------------

        if ml_prediction["risk"] == "Critical":
            return {
                "action": "INITIATE_EMERGENCY_PROTOCOL",
                "summary": "Critical mission risk predicted by AI"
            }

        # -----------------------------
        # AI Anomaly
        # -----------------------------

        if anomaly_result["detected"]:
            return {
                "action": "INVESTIGATE_ANOMALY",
                "summary": "AI anomaly detected"
            }

        # -----------------------------
        # Engine Failure
        # -----------------------------

        if "ENGINE_FAILURE" in alerts:
            return {
                "action": "SWITCH_TO_BACKUP_ENGINE",
                "summary": "Primary engine failure detected"
            }

        # -----------------------------
        # Critical Fuel
        # -----------------------------

        if "CRITICAL_FUEL_LEVEL" in alerts:
            return {
                "action": "ENTER_POWER_SAVE_MODE",
                "summary": "Critical fuel reserve"
            }

        # -----------------------------
        # Critical Battery
        # -----------------------------

        if "CRITICAL_BATTERY_LEVEL" in alerts:
            return {
                "action": "REDUCE_POWER_CONSUMPTION",
                "summary": "Battery critically low"
            }

        # -----------------------------
        # Thermal
        # -----------------------------

        if "THERMAL_CRITICAL" in alerts:
            return {
                "action": "ACTIVATE_THERMAL_PROTECTION",
                "summary": "Thermal protection activated"
            }

        # -----------------------------
        # Orbit
        # -----------------------------

        if "ORBIT_DECAY_WARNING" in alerts:
            return {
                "action": "SCHEDULE_ORBIT_CORRECTION",
                "summary": "Orbital altitude decreasing"
            }

        return {
            "action": "MISSION_NORMAL",
            "summary": "All spacecraft systems nominal"
        }