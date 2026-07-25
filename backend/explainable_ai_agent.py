class ExplainableAIAgent:

    def explain(self, telemetry, prediction):

        reasons = []

        fuel = telemetry["fuel"]
        battery = telemetry["battery"]
        temperature = telemetry["temperature"]
        velocity = telemetry["velocity"]

        if fuel < 10:
            reasons.append({
                "feature": "Fuel",
                "value": f"{fuel:.1f}%",
                "impact": "Critical"
            })

        elif fuel < 25:
            reasons.append({
                "feature": "Fuel",
                "value": f"{fuel:.1f}%",
                "impact": "High"
            })

        if battery < 20:
            reasons.append({
                "feature": "Battery",
                "value": f"{battery:.1f}%",
                "impact": "High"
            })

        if temperature > 90:
            reasons.append({
                "feature": "Temperature",
                "value": f"{temperature:.1f}°C",
                "impact": "Critical"
            })

        elif temperature > 75:
            reasons.append({
                "feature": "Temperature",
                "value": f"{temperature:.1f}°C",
                "impact": "Moderate"
            })

        if velocity > 7:
            reasons.append({
                "feature": "Velocity",
                "value": f"{velocity:.2f} m/s",
                "impact": "Moderate"
            })

        if not reasons:
            reasons.append({
                "feature": "Systems",
                "value": "Nominal",
                "impact": "Healthy"
            })

        return {
            "risk": prediction["risk"],
            "confidence": prediction["confidence"],
            "reasons": reasons
        }