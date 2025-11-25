"use client";
import Image from "next/image";
import { useState, useMemo } from "react";
import EditButton from "./EditButton";
import PermissionButton from "./PermissionButton";
import DeleteButton from "./DeleteButton";
import Chip from "./Chip";
import { useRouter } from "next/navigation";

export default function TeamTable({ columns, data }) {
  const [search, setSearch] = useState("");
  const router = useRouter();

  const filteredData = useMemo(() => {
    return data.filter((row) =>
      Object.values(row).some((v) =>
        String(v).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, data]);

  return (
    <div className="w-full overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full table-fixed min-w-[800px]">
          <tbody>
            {filteredData.map((row, index) => (
              <tr
                key={index}
                className={`${
                  index % 2 === 0 ? " border-b border-gray-200" : ""
                }`}
              >
                {/* USER CELL */}
                <td className="py-6 pr-4 w-1/4">
                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    {row.image ? (
                      <Image
                        src={row.image}
                        width={48}
                        height={48}
                        className="rounded-full object-cover flex-shrink-0"
                        alt=""
                      />
                    ) : (
                      <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-semibold text-lg flex-shrink-0">
                        {row.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                    )}

                    {/* Name + subtitle */}
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-sm text-green-700 truncate">
                        {row.name}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {row.position}
                      </p>
                    </div>
                  </div>
                </td>

                {/* EMAIL COLUMN */}
                <td className="py-6 pr-4 w-1/4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Email</p>
                    <p
                      className="text-sm text-gray-700 truncate"
                      title={row.email}
                    >
                      {row.email}
                    </p>
                  </div>
                </td>

                {/* PHONE COLUMN */}
                <td className="py-6 pr-4 w-1/6">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Phone</p>
                    <p className="text-sm text-gray-700 truncate">
                      {row.phone}
                    </p>
                  </div>
                </td>

                {/* ROLE COLUMN */}
                <td className="py-6 pr-4 w-1/8">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Role</p>
                    <p className="text-sm text-gray-700 truncate">
                      {row.role}
                    </p>
                  </div>
                </td>

                {/* STATUS COLUMN */}
                <td className="py-6 pr-4 w-1/8">
                  <div className="flex flex-col justify-end h-full">
                    <p className="text-xs text-gray-500 mb-1">Status</p>
                    <Chip 
                      label={row.status} 
                      variant={row.status.toLowerCase()} 
                      size="xs"
                    />
                  </div>
                </td>

                {/* ACTION COLUMN */}
                <td className="py-6 w-1/6">
                  <div className="flex flex-col justify-end h-full">
                    <p className="text-xs text-gray-500 mb-1">Action</p>
                    <div className="flex gap-2">
                      <EditButton
                        onClick={() =>
                          router.push("/admin/management/edit-team-member/")
                        }
                      />
                      <PermissionButton 
                       onClick={() =>
                          router.push("/admin/management/permissions/")
                        } 
                      />
                      <DeleteButton />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
