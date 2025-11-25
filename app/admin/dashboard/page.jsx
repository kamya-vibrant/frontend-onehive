"use client";
import React from "react";
import Icon from "../../components/ui/Icon";
import Card from "@/app/components/ui/Card";
import HeadingTitle from "@/app/components/ui/HeadingTitle";
import KeyValue from "@/app/components/ui/KeyValue";
import { usePageTitle } from "@/app/hooks/usePageTitle";

const DashboardPage = () => {
  usePageTitle("Dashboard");
  
  const dashboardCards = [
    {
      title: "Total Revenue of\nthe School",
      value: "$24,580",
      icon: "solar:dollar-bold",
      iconColor: "text-green-600",
      bgColor: "bg-green-100",
      size: 34,
    },
    {
      title: "Total Users",
      value: "1,147",
      icon: "teenyicons:users-solid",
      iconColor: "text-blue-600",
      bgColor: "bg-blue-100",
      size: 26,
    },
    {
      title: "Total Fundraiser\nCampaigns",
      value: "350",
      icon: "clarity:piggy-bank-solid",
      iconColor: "text-purple-600",
      bgColor: "bg-purple-100",
      size: 34,
    },
    {
      title: "Upcoming Events",
      value: "12",
      icon: "bi:calendar2-event-fill",
      iconColor: "text-orange-600",
      bgColor: "bg-orange-100",
      size: 28,
    },
  ];

  const recentActivities = [
    {
      title: "Canteen Order #1234",
      time: "2mins ago",
      amount: "$45.50",
    },
    {
      title: "Tennis Court Booking",
      time: "15mins ago",
      amount: "$30.00",
    },
    {
      title: "School Uniform Orders",
      time: "3hours ago",
      amount: "$45.00",
    },
    {
      title: "Chocolate Drive Order",
      time: "5mins ago",
      amount: "$50.00",
    },
  ];

  const upcomingEvents = [
    {
      title: "School Disco",
      date: "Nov 25, 2025",
      tickets: "150 tickets",
    },
    {
      title: "Basketball Finals",
      date: "Nov 27, 2025",
      tickets: "50 tickets",
    },
    {
      title: "Fundraising BBQ",
      date: "Nov 30, 2025",
      tickets: "3 tickets",
    },
  ];

  const financeOverview = [
    {
      title: "Canteen Revenue",
      value: "$8,450",
    },
    {
      title: "Uniform Revenue",
      value: "$5,230",
    },
    {
      title: "Store Revenue",
      value: "$3,900",
    },
    {
      title: "Fundraising",
      value: "$7,000",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <HeadingTitle
          title="Welcome School Admin"
          type="green"
          textSize="text-3xl"
        />
        <p className="text-gray-500">You can view all the Total Revenue</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardCards.map((card, index) => (
          <Card key={index} className="px-5 py-8">
            <div className="flex flex-col">
              <div className="flex justify-start mb-4">
                <div
                  className={`w-12 h-12 ${card.bgColor} rounded-2xl flex items-center justify-center`}
                >
                  <Icon
                    name={card.icon}
                    size={card.size}
                    className={card.iconColor}
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <p className="text-md text-[#717182] font-medium mb-2">
                  {card.title}
                </p>
                <p className="text-3xl font-bold text-[#434B5B]">
                  {card.value}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="mb-6">
            <HeadingTitle
              title="Recent Activity"
              type="green"
              textSize="text-xl"
            />
          </div>
          <div>
            {recentActivities.map((activity, index) => (
              <div key={index}>
                <div className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-50 p-2 rounded-xl flex items-center justify-center">
                      <Icon
                        name="material-symbols:shopping-cart"
                        size={24}
                        className="text-orange-500"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-[#425166]">
                        {activity.title}
                      </p>
                      <p className="text-sm text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                  <span className="text-green-600 font-semibold">
                    {activity.amount}
                  </span>
                </div>
                {index < recentActivities.length - 1 && (
                  <hr className="border-gray-200" />
                )}
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-6">
            <HeadingTitle
              title="Upcoming Events"
              type="blue"
              textSize="text-xl"
            />
          </div>
          <div>
            {upcomingEvents.map((event, index) => (
              <div key={index}>
                <div className="flex items-center justify-between py-4">
                  <div>
                    <p className="font-medium text-[#425166]">{event.title}</p>
                    <p className="text-sm text-gray-500">{event.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">
                      {event.tickets}
                    </p>
                    <p className="text-sm text-gray-500">Sold</p>
                  </div>
                </div>
                {index < upcomingEvents.length - 1 && (
                  <hr className="border-gray-200" />
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="bg-white p-6 rounded-xl">
        <div className="mb-6">
          <HeadingTitle
            title="Finance Overview - November 2025"
            type="green"
            textSize="text-xl"
          />
        </div>
        <div className="flex justify-between flex-wrap gap-4">
          {financeOverview.map((item, index) => (
            <div key={index}>
              {/* <p className="text-sm text-gray-500 mb-1">{item.title}</p>
              <p className="text-2xl font-bold text-gray-900">{item.value}</p> */}
              <KeyValue
                label={item.title}
                value={item.value}
                labelClass="text-sm text-[#717182] font-medium"
                valueClass="text-[1.5rem] font-bold text-[#425166]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
