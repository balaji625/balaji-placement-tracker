import { RoadmapTracker } from "@/components/RoadmapTracker";
import { WEB_DEV_ROADMAP } from "@/lib/dsaQuestions";

const WebDev = () => {
  return (
    <RoadmapTracker
      storageKey="webdev"
      roadmap={WEB_DEV_ROADMAP}
      title="Web Development"
      subtitle="A clear, step-by-step learning plan from HTML to deployment."
      timerSection="WebDev"
      accent="primary"
    />
  );
};

export default WebDev;
