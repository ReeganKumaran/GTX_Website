import { AlertCircle, CheckCircle } from "lucide-react";

/** Success or error message for a submitted form, announced when it appears. */
const FormStatus = ({ status }) => {
  const isError = status.type === "error";
  const isSuccess = status.type === "success";
  const Icon = isError ? AlertCircle : CheckCircle;

  return (
    <div role={isError ? "alert" : "status"}>
      {(isError || isSuccess) && (
        <div
          className={`p-4 rounded-lg flex items-start gap-3 text-left ${
            isError ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"
          }`}
        >
          <Icon className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
          <p className="text-sm">{status.message}</p>
        </div>
      )}
    </div>
  );
};

export default FormStatus;
