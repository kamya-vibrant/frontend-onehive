"use client";
import Button from "@/app/components/ui/Button";
import Card from "@/app/components/ui/Card";
import HeadingTitle from "@/app/components/ui/HeadingTitle";
import Icon from "@/app/components/ui/Icon";
import SearchField from "@/app/components/ui/SearchField";
import TeamTable from "@/app/components/ui/TeamTable";
import { usePageTitle } from "@/app/hooks/usePageTitle";
import { useRouter } from "next/navigation";
import React from "react";

const Management = () => {
  const router = useRouter();
    usePageTitle("");
  const StateCard = [
    {
      title: "Total Members",
      value: 120,
      icon: "heroicons:users-solid",
      iconColor: "text-green-600",
      bgColor: "bg-green-100",
      iconSize: 30,
    },
    {
      title: "Active Users",
      value: 112,
      icon: "ooui:user-active",
      iconColor: "text-blue-600",
      bgColor: "bg-blue-100",
      iconSize: 28,
    },
    {
      title: "Admin Users",
      value: 12,
      icon: "eos-icons:admin",
      iconColor: "text-orange-600",
      bgColor: "bg-orange-100",
      iconSize: 30,
    },
    {
      title: "New This Month",
      value: 22,
      icon: "streamline:user-add-plus-solid",
      iconColor: "text-purple-600",
      bgColor: "bg-purple-100",
      iconSize: 28,
    },
  ];
   const columns = [
  { label: "Member", accessor: "user" },
  { label: "Email", accessor: "email" },
  { label: "Phone", accessor: "phone" },
  { label: "Role", accessor: "role" },
  { label: "Status", accessor: "status" },
];
const teamData = [
  {
    name: "Tim Watson",
    position: "School Admin",
    image: "/assets/profile-image.png",
    email: "tim@brisbanesouthssc.eq.edu.au",
    phone: "07 3456 1237",
    role: "Super admin",
    status: "Active",
  },
  {
    name: "Elyza Montesa",
    position: "School Canteen Manager",
    image: "/assets/profile-image.png",
    email: "elyza@brisbanesouthssc.eq.edu.au",
    phone: "07 3456 1237",
    role: "Super admin",
    status: "Disable",
  },
  {
    name: "Deepak Choudhary",
    position: "School Store Manager",
    email: "deepak@brisbanesouthssc.eq.edu.au",
    phone: "07 3456 1237",
    role: "Super admin",
    status: "Disable",
  },
  {
    name: "Jeric David",
    position: "School Event Organiser",
    email: "jeric@brisbanesouthssc.eq.edu.au",
    phone: "07 3456 1237",
    role: "Super admin",
    status: "Active",
  },
  {
    name: "Ally Hernandez",
    position: "School Canteen Manager",
    email: "ally@brisbanesouthssc.eq.edu.au",
    phone: "07 3456 1237",
    role: "Super admin",
    status: "Active",
  },
  {
    name: "Kamya",
    position: "School Store Manager",
    email: "kamya@brisbanesouthssc.eq.edu.au",
    phone: "07 3456 1237",
    role: "Super admin",
    status: "Disable",
  },
];
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <HeadingTitle
            title="Team Management"
            subtitle="Manage member and users permissions"
            type="green"
            textSize="text-3xl"
          />
        </div>
        <Button title="Add New Member" type="blue" icon="gravity-ui:plus" onClick={()=>router.push("/admin/management/add-team-member")} />
      </div>
      <div className="flex flex-col gap-6 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"> 
          {StateCard.map((card, index) => (
            <Card
              key={index}
              className="px-6 py-8 flex items-center justify-between"
            >
              <div className="flex flex-col">
                <p className="text-md text-[#717182] font-medium mb-2">
                  {card.title}
                </p>
                <p className="text-3xl font-bold text-[#434B5B]">
                  {card.value}
                </p>
              </div>
              <div
                className={`w-12 h-12 ${card.bgColor} rounded-2xl flex items-center justify-center`}
              >
                <Icon
                  name={card.icon}
                  size={card.iconSize}
                  className={card.iconColor}
                />
              </div>
            </Card>
          ))}
        </div>

        <Card className="px-6 py-8 flex flex-col gap-y-6">
            <div className="flex items-center justify-between">
                <HeadingTitle
                    title="All Team Members"
                    textSize="text-xl"
                />
                <SearchField className="!bg-[#F9FAFB]"/>
            </div>
          <TeamTable columns={columns} data={teamData} pageSize={10} />     
        </Card>
      </div>
    </>
  );
};

export default Management;
