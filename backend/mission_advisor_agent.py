class MissionAdvisorAgent:

    def advise(self, telemetry, anomaly, ml_prediction, decision):

        phase = telemetry["mission_phase"]
        fuel = telemetry["fuel"]
        battery = telemetry["battery"]
        temperature = telemetry["temperature"]
        engine = telemetry["engine_status"]

        action = decision.get("action", "")

        # ------------------------------------------------
        # AI Prediction
        # ------------------------------------------------

        if ml_prediction["risk"] == "Critical":

         return {
        "title": "🚨 Critical AI Risk Assessment",

        "assessment":
            "The predictive AI model forecasts a very high probability of mission failure.",

        "recommendation":
            action.replace("_", " "),

        "guidance":
            "Immediate intervention is required. Activate emergency procedures, notify Mission Control, and prepare backup spacecraft systems."
    }

        # ------------------------------------------------
        # Engine
        # ------------------------------------------------

        if engine == "CRITICAL":

            return (
                "🚀 PROPULSION SYSTEM FAILURE\n\n"
                "Critical engine instability detected.\n\n"
                "Switch to backup propulsion if available.\n"
                "Abort non-essential maneuvers.\n"
                "Prepare contingency mission procedures."
            )

        # ------------------------------------------------
        # Fuel
        # ------------------------------------------------

        if fuel < 10:

            return (
                "⛽ CRITICAL FUEL RESERVE\n\n"
                "Fuel has dropped below the emergency reserve threshold.\n\n"
                "Conserve propellant.\n"
                "Disable unnecessary spacecraft operations.\n"
                "Prioritize mission recovery."
            )

        # ------------------------------------------------
        # Battery
        # ------------------------------------------------

        if battery < 20:

            return (
                "🔋 POWER SYSTEM WARNING\n\n"
                "Battery reserve is critically low.\n\n"
                "Switch to power-saving mode.\n"
                "Disable non-essential payloads."
            )

        # ------------------------------------------------
        # Thermal
        # ------------------------------------------------

        if temperature > 90:

            return (
                "🌡 THERMAL WARNING\n\n"
                "Spacecraft temperature is approaching operational limits.\n\n"
                "Activate thermal management systems.\n"
                "Reduce onboard power consumption."
            )

        # ------------------------------------------------
        # Orbit
        # ------------------------------------------------

        if anomaly["type"] == "ORBIT_DECAY":

            return (
                "🛰 ORBIT DECAY DETECTED\n\n"
                "Orbital altitude is decreasing.\n\n"
                "Schedule an orbital correction maneuver."
            )

        # ------------------------------------------------
        # Descent
        # ------------------------------------------------

        if phase == "DESCENT":

            return (
                "🌍 DESCENT OPERATIONS\n\n"
                "Spacecraft is currently descending.\n\n"
                "Continue monitoring landing systems, "
                "velocity, thermal load, and remaining fuel."
            )

        # ------------------------------------------------
        # Launch
        # ------------------------------------------------

        if phase == "LAUNCH":

            return (
                "🚀 LAUNCH PHASE\n\n"
                "Launch sequence progressing normally.\n\n"
                "Continue monitoring propulsion, fuel consumption, "
                "and structural integrity."
            )

        # ------------------------------------------------
        # Orbit Normal
        # ------------------------------------------------

        if phase == "ORBIT":

            return (
                "🛰 ORBITAL OPERATIONS\n\n"
                "All primary spacecraft systems are operating normally.\n\n"
                "Continue routine monitoring and scheduled mission operations."
            )

        # ------------------------------------------------
        # Default
        # ------------------------------------------------

        return (
            "✅ MISSION STATUS NOMINAL\n\n"
            "All monitored spacecraft systems are operating within expected limits.\n\n"
            "No corrective action is currently required."
        )