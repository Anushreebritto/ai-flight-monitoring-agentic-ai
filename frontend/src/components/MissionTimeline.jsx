export default function MissionTimeline({ phase }) {
  const phases = [
    "LAUNCH",
    "ASCENT",
    "ORBIT",
    "DESCENT",
    "LANDING",
  ];

  const currentIndex = phases.indexOf(phase);

  return (
    <section className="mc-panel p-4">
      <div className="mb-4 flex items-center">
        <h2 className="mc-label mc-mono text-xs text-mc-cyan">
          Mission Timeline
        </h2>

        <div className="ml-3 h-px flex-1 bg-gradient-to-r from-mc-cyan/40 to-transparent" />
      </div>

      <div className="flex items-center justify-between">

        {phases.map((item, index) => {

          let color =
            "border-slate-600 text-slate-500";

          if (index < currentIndex)
            color =
              "border-green-500 bg-green-500/10 text-green-400";

          if (index === currentIndex)
            color =
              "border-cyan-400 bg-cyan-400/10 text-cyan-300";

          return (
            <div
              key={item}
              className="flex flex-1 items-center"
            >
              <div className="flex flex-col items-center">

                <div
                  className={`h-5 w-5 rounded-full border-2 ${color}`}
                />

                <span className="mt-2 text-[11px] font-semibold tracking-wider">
                  {item}
                </span>

              </div>

              {index !== phases.length - 1 && (
                <div className="mx-2 h-[2px] flex-1 bg-slate-700" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}