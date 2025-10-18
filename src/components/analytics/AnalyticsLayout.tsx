"use client";
import ActiveCampaignChart from "./ActiveCampaignChart";
import { StatProps } from "./analytics.type";
import AreaChart from "./AreaChart";
import RecentArticles from "./NotificationList";
import { Stats } from "./Stats";
import { Skeleton } from "@/components/ui/skeleton";
import TopPerforming from "./TopPerforming";

function AnalyticsLayout() {
  const stats: StatProps[] = [
    {
      title: "Active Campaigns",
      value: 100,
    },
    {
      title: "Total Donors",
      value: `1,000`,
    },
    {
      title: "Success",
      value: `${78}%`,
    },
    {
      title: "Total Donations &Sales",
      value: `$100,000`,
    },
  ];
  return (
    <div className="space-y-4 min-w-0">
      {false ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((_, i) => (
            <div key={i} className="w-full">
              <div className="p-6 border rounded-lg bg-white">
                <div className="text-center space-y-2 h-28">
                  <Skeleton className="h-4 w-24 mx-auto bg-gray-200" />
                  <Skeleton className="h-8 w-16 mx-auto bg-gray-200" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Stats stats={stats} />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        <div className="h-[450px] min-w-0 ">
          <ActiveCampaignChart />
        </div>
        <div className="h-[450px] min-w-0">
          <AreaChart />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        <RecentArticles
          recentArticles={[
            {
              id: "1",
              title: "New Campaign Launch",
              message:
                "A new fundraising campaign has been launched successfully",
              type: "success",
              time: "2024-01-15",
              read: false,
              createdAt: "2024-01-15T10:00:00Z",
            },
          ]}
        />
        <TopPerforming />
      </div>
    </div>
  );
}

export default AnalyticsLayout;
