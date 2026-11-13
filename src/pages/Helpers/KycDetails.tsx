
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function KycDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">

      <button
        onClick={() => navigate("/kyc")}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
      >
        <ArrowLeft size={18} />
        Back to KYC Verification
      </button>

      <div className="bg-white border border-gray-200 rounded-xl p-6">

        <div className="flex items-center gap-3">

          <div className="bg-blue-50 p-3 rounded-lg">
            <ShieldCheck className="text-blue-600" size={26} />
          </div>

          <div>
            <h1 className="text-xl font-bold text-gray-800">
              KYC Details
            </h1>

            <p className="text-sm text-gray-500">
              Application ID: {id}
            </p>
          </div>

        </div>

        <div className="mt-6 border-t pt-5">
          <p className="text-gray-600">
            Detailed helper information and uploaded documents
            will be loaded here using the KYC backend API.
          </p>
        </div>

      </div>

    </div>
  );
}
