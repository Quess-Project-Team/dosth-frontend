
import { Eye, FileCheck } from "lucide-react";

import type { KycApplication } from "./kyc.types";

import KycStatusBadge from "./KycStatusBadge";

interface Props {
  applications: KycApplication[];
  onView: (application: KycApplication) => void;
}

export default function KycTable({
  applications,
  onView,
}: Props) {

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

      {/* Table Heading */}

      <div className="p-5 border-b border-gray-100">

        <div className="flex items-center justify-between">

          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              KYC Applications
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Review and manage helper verification requests.
            </p>
          </div>

          <FileCheck size={23} className="text-blue-600" />

        </div>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table className="w-full text-sm text-left">

          <thead className="bg-gray-50 text-gray-600">

            <tr>
              <th className="px-5 py-4 font-semibold">Helper ID</th>
              <th className="px-5 py-4 font-semibold">Helper Name</th>
              <th className="px-5 py-4 font-semibold">Email</th>
              <th className="px-5 py-4 font-semibold">Document</th>
              <th className="px-5 py-4 font-semibold">Submitted Date</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 font-semibold">Action</th>
            </tr>

          </thead>

          <tbody>

            {applications.length > 0 ? (

              applications.map((item) => (

                <tr
                  key={item.id}
                  className="border-t border-gray-100 hover:bg-blue-50/30 transition-colors"
                >

                  <td className="px-5 py-4 font-medium text-gray-700">
                    {item.id}
                  </td>

                  <td className="px-5 py-4 font-medium text-gray-800">
                    {item.helperName}
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {item.email}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {item.documentType}
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {item.submittedDate}
                  </td>

                  <td className="px-5 py-4">
                    <KycStatusBadge status={item.status} />
                  </td>

                  <td className="px-5 py-4">

                    <button
                      onClick={() => onView(item)}
                      className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
                    >
                      <Eye size={16} />
                      View
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td
                  colSpan={7}
                  className="text-center py-12 text-gray-500"
                >
                  No KYC applications found.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}
