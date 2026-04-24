import HistoryList from "@/components/history-list";
import AchievementsPanel from "@/components/achievements-panel";

export default function HistoryPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-8 text-2xl font-bold text-primary">
        Study History &amp; Achievements
      </h1>

      <div className="flex flex-col gap-10">
        <HistoryList />
        <AchievementsPanel />
      </div>
    </div>
  );
}
