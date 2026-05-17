import { supabase } from "../lib/supabase";
import { Sprint } from "../lib/types";
import { SprintBoard } from "./components/sprint-board";


async function getSprints(): Promise<Sprint[]> {
  const { data: sprints, error: sprintError } = await supabase
    .from("sprints")
    .select("*")
    .order("start_date", { ascending: true });

  if (sprintError) throw sprintError;

  const { data: features, error: featureError } = await supabase
    .from("features")
    .select("*")
    .order("priority", { ascending: true });

  if (featureError) throw featureError;

  return (sprints || []).map((sprint) => ({
    ...sprint,
    features: (features || []).filter((f) => f.sprint_id === sprint.id),
  }));
}

export default async function Home() {
  const sprints = await getSprints();

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-[#e0e0e6]">
      <header className="border-b border-[#1e1e2e] px-6 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold tracking-tight text-white">
              Sprint Tracker
            </h1>
            <p className="text-sm text-[#6b6b80] mt-0.5">
              {sprints.length} sprint{sprints.length !== 1 ? "s" : ""} ·{" "}
              {sprints.reduce(
                (acc, s) => acc + (s.features?.length || 0),
                0
              )}{" "}
              features
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <SprintBoard sprints={sprints} />
      </div>
    </main>
  );
}