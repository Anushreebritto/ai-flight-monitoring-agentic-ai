import random


def generate_telemetry(step=0):
    """
    NASA-style spacecraft telemetry simulator.

    Mission progression:
    LAUNCH -> ASCENT -> ORBIT -> DESCENT -> LANDING
    """

    # -------------------------------------------------
    # MISSION PHASE
    # -------------------------------------------------

    if step < 20:
        phase = "LAUNCH"

    elif step < 50:
        phase = "ASCENT"

    elif step < 90:
        phase = "ORBIT"

    elif step < 120:
        phase = "DESCENT"

    else:
        phase = "LANDING"

    # -------------------------------------------------
    # LAUNCH
    # -------------------------------------------------

    if phase == "LAUNCH":

        altitude = max(
            0,
            step * 8 + random.uniform(-3, 3)
        )

        velocity = max(
            0,
            step * 1.8 + random.uniform(-1, 1)
        )

        fuel = max(
            70,
            100 - step * 1.5 + random.uniform(-1, 1)
        )

        temperature = (
            35
            + step * 0.7
            + random.uniform(-2, 2)
        )

        battery = max(
            90,
            100 - step * 0.25 + random.uniform(-0.5, 0.5)
        )

    # -------------------------------------------------
    # ASCENT
    # -------------------------------------------------

    elif phase == "ASCENT":

        ascent_step = step - 20

        altitude = min(
            800,
            160 + ascent_step * 21 + random.uniform(-5, 5)
        )

        velocity = min(
            80,
            36 + ascent_step * 1.5 + random.uniform(-1, 1)
        )

        fuel = max(
            45,
            70 - ascent_step * 0.8 + random.uniform(-1, 1)
        )

        temperature = (
            50
            + ascent_step * 0.25
            + random.uniform(-2, 2)
        )

        battery = max(
            80,
            95 - ascent_step * 0.3 + random.uniform(-0.5, 0.5)
        )

    # -------------------------------------------------
    # ORBIT
    # -------------------------------------------------

    elif phase == "ORBIT":

        orbit_step = step - 50

        altitude = 800 + random.uniform(-8, 8)

        velocity = 80 + random.uniform(-2, 2)

        fuel = max(
            20,
            46 - orbit_step * 0.55 + random.uniform(-0.8, 0.8)
        )

        temperature = (
            40
            + random.uniform(-4, 4)
        )

        battery = max(
            55,
            80 - orbit_step * 0.35 + random.uniform(-0.5, 0.5)
        )

    # -------------------------------------------------
    # DESCENT
    # -------------------------------------------------

    elif phase == "DESCENT":

        descent_step = step - 90

        altitude = max(
            0,
            800 - descent_step * 26.5 + random.uniform(-5, 5)
        )

        velocity = max(
            0,
            80 - descent_step * 2.6 + random.uniform(-1, 1)
        )

        fuel = max(
            3,
            20 - descent_step * 0.5 + random.uniform(-0.5, 0.5)
        )

        temperature = (
            45
            + descent_step * 0.35
            + random.uniform(-2, 2)
        )

        battery = max(
            20,
            55 - descent_step * 0.8 + random.uniform(-0.5, 0.5)
        )

    # -------------------------------------------------
    # LANDING
    # -------------------------------------------------

    else:

        altitude = 0

        velocity = 0

        fuel = max(
            3,
            5 + random.uniform(-0.5, 0.5)
        )

        temperature = (
            45
            + random.uniform(-2, 2)
        )

        battery = max(
            20,
            25 + random.uniform(-1, 1)
        )

    # -------------------------------------------------
    # ENGINE STATUS
    # -------------------------------------------------

    engine_status = "OK"

    if fuel < 15:
        if random.random() < 0.25:
            engine_status = "WARNING"

    if fuel < 8:
        if random.random() < 0.45:
            engine_status = "CRITICAL"

    # -------------------------------------------------
    # TELEMETRY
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