
import { X, CheckCircle, XCircle, FileText } from "lucide-react";

import type { KycApplication } from "./kyc.types";
import KycStatusBadge from "./KycStatusBadge";

interface Props {
  application: KycApplication | null;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export default function KycDocumentViewer({
  application,
  onClose,
  onApprove,
  onReject,
}: Props) {

  if (!application) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">

      <div className="bg-white rounded-2xl w-full max-w-2xl shadow-xl max-h-[90vh] overflow-y-auto">

        {/* Header */}

        <div className="flex items-center justify-between p-5 border-b">

          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              KYC Application Details
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Review helper information and documents.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
            aria-label="Close details"
          >
            <X size={20} />
          </button>

        </div>

        {/* Application Information */}

        <div className="p-6 space-y-6">

          <div className="flex items-center justify-between">

            <h3 className="font-semibold text-gray-800">
              Helper Information
            </h3>

            <KycStatusBadge status={application.status} />

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            <div>
              <p className="text-sm text-gray-500">Application ID</p>
              <p className="font-medium mt-1">{application.id}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Helper Name</p>
              <p className="font-medium mt-1">
                {application.helperName}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium mt-1">{application.email}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium mt-1">{application.phone}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Document Type</p>
              <p className="font-medium mt-1">
                {application.documentType}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Submitted Date</p>
              <p className="font-medium mt-1">
                {application.submittedDate}
              </p>
            </div>

          </div>

          {/* Document Preview */}

          <div className="border border-gray-200 rounded-xl p-5">

            <h3 className="font-semibold text-gray-800 mb-4">
              Uploaded Document
            </h3>

            {application.documentUrl ? (

              <a
                href={application.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-blue-600 hover:underline"
              >
                <FileText size={24} />
                View uploaded document
              </a>

            ) : (

              <div className="bg-gray-50 rounded-lg p-6 text-center">

                <FileText
                  size={35}
                  className="mx-auto text-gray-400"
                />

                <p className="text-sm text-gray-500 mt-2">
                  Document preview will appear after backend integration.
                </p>

              </div>

            )}

          </div>

        </div>

        {/* Footer */}

        <div className="flex flex-wrap justify-end gap-3 p-5 border-t">

          <button
            onClick={() => onReject(application.id)}
            disabled={application.status !== "Pending"}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <XCircle size={17} />
            Reject
          </button>

          <button
            onClick={() => onApprove(application.id)}
            disabled={application.status !== "Pending"}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <CheckCircle size={17} />
            Approve
          </button>

        </div>

      </div>

    </div>
  );
}
