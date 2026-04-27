import { RoadmapTracker } from "@/components/RoadmapTracker";
import { PYTHON_ROADMAP } from "@/lib/dsaQuestions";

const Python = () => {
  return (
    <RoadmapTracker
      storageKey="python"
      roadmap={PYTHON_ROADMAP}
      title="Python Tech"
      subtitle="From Python core to Flask, FastAPI and Django — your full backend roadmap."
      timerSection="Python"
      accent="accent"
    />
  );
};

export default Python;
