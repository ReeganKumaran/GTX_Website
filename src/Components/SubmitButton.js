import { Send } from "lucide-react";

/** Uses aria-disabled while sending so keyboard focus stays on the button. */
const SubmitButton = ({ sending, children }) => (
  <button
    type="submit"
    aria-disabled={sending}
    className={`w-full px-6 py-3 font-medium text-white rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 transition-colors flex items-center justify-center gap-2 ${
      sending ? "opacity-60 cursor-not-allowed" : "hover:from-blue-700 hover:to-blue-800"
    }`}
  >
    {sending ? (
      <>
        <span
          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"
          aria-hidden="true"
        />
        Sending...
      </>
    ) : (
      <>
        <Send className="w-5 h-5" aria-hidden="true" />
        {children}
      </>
    )}
  </button>
);

export default SubmitButton;
