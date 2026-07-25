import random


def generate_telemetry(step=0):
    """
    NASA-style spacecraft telemetry simulator.
    Mission progresses through:
    Launch -> Orbit -> Descent
    """

    # -------------------------------------------------
    # Mission Phase
    # -------------------------------------------------

    if step < 25:
        phase = "LAUNCH"

    elif step < 80:
        phase = "ORBIT"

    else:
        phase = "DESCENT"

    # -------------------------------------------------
    # LAUNCH
    # -------------------------------------------------

    if phase == "LAUNCH":

        altitude = min(400, step * 16 + random.uniform(-4, 4))

        velocity = min(7.8, step * 0.32 + random.uniform(-0.1, 0.1))

        fuel = max(45, 100 - step * 2.2 + random.uniform(-1, 1))

        temperature = 35 + step * 1.2 + random.uniform(-2, 2)

        battery = max(88, 100 - step * 0.35 + random.uniform(-0.5, 0.5))

    # -------------------------------------------------
    # ORBIT
    # -------------------------------------------------

    elif phase == "ORBIT":

        orbit_step = step - 25

        altitude = 400 + random.uniform(-6, 6)

        velocity = 7.8 + random.uniform(-0.08, 0.08)

        fuel = max(
            20,
            45 - orbit_step * 0.45 + random.uniform(-0.5, 0.5)
        )

        temperature = 28 + random.uniform(-6, 6)

        battery = max(
            60,
            88 - orbit_step * 0.25 + random.uniform(-0.5, 0.5)
        )

    # -------------------------------------------------
    # DESCENT
    # -------------------------------------------------

    else:

        descent_step = step - 80

        altitude = max(
            0,
            400 - descent_step * 14 + random.uniform(-5, 5)
        )

        velocity = max(
            0,
            7.8 - descent_step * 0.22 + random.uniform(-0.08, 0.08)
        )

        fuel = max(
            3,
            20 - descent_step * 0.32 + random.uniform(-0.5, 0.5)
        )

        temperature = min(
    95,
    45 + descent_step * 0.25 + random.uniform(-2, 2)
)

        battery = max(
            20,
            60 - descent_step * 0.35 + random.uniform(-0.5, 0.5)
        )

    # -------------------------------------------------
    # Engine Status
    # -------------------------------------------------

    engine_status = "OK"

    if fuel < 15:

        if random.random() < 0.25:
            engine_status = "WARNING"

    if fuel < 8:

        if random.random() < 0.45:
            engine_status = "CRITICAL"

    # -------------------------------------------------
    # Telemetry Dictionary
    # -------------------------------------------------

    telemetry = {

        "timestamp": step,

        "mission_phase": phase,

        "altitude": round(altitude, 2),

        "velocity": round(velocity, 2),

        "fuel": round(fuel, 2),

        "temperature": round(temperature, 2),

        "battery": round(battery, 2),

        "engine_status": engine_status

    }

    return telemetry