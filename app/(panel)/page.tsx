import { PageHeader } from "@/components/dashboard/page-header";
import { OverviewCard } from "@/components/dashboard/overview-card";
import { ViewsChart } from "@/components/dashboard/views-chart";
import { RecentProjects } from "@/components/dashboard/recent-projects";
import { ActivityCard } from "@/components/dashboard/activity-card";
export const instant = false;
export default function Home() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader title="Dashboard" />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex flex-col gap-6">
          <OverviewCard />
          <ViewsChart />
        </div>
        <div className="flex flex-col gap-6">
          <RecentProjects />
          <ActivityCard />
        </div>
      </div>
    </div>
  );
}
