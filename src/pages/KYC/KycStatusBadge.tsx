
import type { KycStatus } from "./kyc.types";

interface Props {
  status: KycStatus;
}

export default function KycStatusBadge({ status }: Props) {
  const styles: Record<KycStatus, string> = {
    Pending: "bg-amber-50 text-amber-700 border-amber-200",
    Approved: "bg-green-50 text-green-700 border-green-200",
    Rejected: "bg-red-50 text-red-700 border-red-200",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-semibold ${styles[status]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-2" />
      {status}
    </span>
  );
}
