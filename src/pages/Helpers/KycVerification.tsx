
import { useState } from "react";


// KYC Components
import KycStats from "../KYC/KycStats";
import KycFilters from "../KYC/KycFilters";
import KycTable from "../KYC/KycTable";
import KycDocumentViewer from "../KYC/KycDocumentViewer";

// KYC Types
import type {
  KycApplication,
  KycFilterStatus,
} from "../KYC/kyc.types";

// Temporary demonstration data

const initialApplications: KycApplication[] = [
  {
    id: "KYC001",
    helperName: "Rahul Kumar",
    email: "rahul@example.com",
    phone: "9876543210",
    documentType: "Aadhaar Card",
    submittedDate: "10 Nov 2026",
    status: "Pending",
  },
  {
    id: "KYC002",
    helperName: "Priya Sharma",
    email: "priya@example.com",
    phone: "9876543211",
    documentType: "PAN Card",
    submittedDate: "09 Nov 2026",
    status: "Approved",
  },
  {
    id: "KYC003",
    helperName: "Amit Das",
    email: "amit@example.com",
    phone: "9876543212",
    documentType: "Aadhaar Card",
    submittedDate: "08 Nov 2026",
    status: "Rejected",
  },
  {
    id: "KYC004",
    helperName: "Sneha Patnaik",
    email: "sneha@example.com",
    phone: "9876543213",
    documentType: "PAN Card",
    submittedDate: "10 Nov 2026",
    status: "Pending",
  },
];

export default function KycVerification() {

  // Store all KYC applications

  const [applications, setApplications] =
    useState<KycApplication[]>(initialApplications);

  // Search state

  const [search, setSearch] = useState("");

  // Filter state

  const [status, setStatus] =
    useState<KycFilterStatus>("All");

  // Selected application for viewing

  const [selectedApplication, setSelectedApplication] =
    useState<KycApplication | null>(null);

  // Calculate statistics

  const total = applications.length;

  const pending = applications.filter(
    (item) => item.status === "Pending"
  ).length;

  const approved = applications.filter(
    (item) => item.status === "Approved"
  ).length;

  const rejected = applications.filter(
    (item) => item.status === "Rejected"
  ).length;

  // Search and filter applications

  const filteredApplications = applications.filter((item) => {

    const searchValue = search.toLowerCase();

    const matchesSearch =
      item.helperName.toLowerCase().includes(searchValue) ||
      item.email.toLowerCase().includes(searchValue) ||
      item.id.toLowerCase().includes(searchValue);

    const matchesStatus =
      status === "All" || item.status === status;

    return matchesSearch && matchesStatus;
  });

  // Open application details

  const handleView = (application: KycApplication) => {
    setSelectedApplication(application);
  };

  // Approve application

  const handleApprove = (id: string) => {

    const confirmed = window.confirm(
      "Are you sure you want to approve this application?"
    );

    if (!confirmed) return;

    setApplications((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: "Approved" }
          : item
      )
    );

    setSelectedApplication(null);
  };

  // Reject application

  const handleReject = (id: string) => {

    const confirmed = window.confirm(
      "Are you sure you want to reject this application?"
    );

    if (!confirmed) return;

    setApplications((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: "Rejected" }
          : item
      )
    );

    setSelectedApplication(null);
  };

  return (

    <div className="space-y-6">

      {/* Page Header */}

      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          KYC Verification
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Manage and verify helper identity documents.
        </p>
      </div>

      {/* Statistics Cards */}

      <KycStats
        total={total}
        pending={pending}
        approved={approved}
        rejected={rejected}
      />

      {/* Search and Filters */}

      <KycFilters
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
      />

      {/* Applications Table */}

      <KycTable
        applications={filteredApplications}
        onView={handleView}
      />

      {/* Document Viewer */}

      <KycDocumentViewer
        application={selectedApplication}
        onClose={() => setSelectedApplication(null)}
        onApprove={handleApprove}
        onReject={handleReject}
      />

    </div>
  );
}
