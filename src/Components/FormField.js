import { MESSAGE_MAX } from "../utils/validation";

/**
 * Labelled input, select or textarea with its error message wired up for
 * screen readers. Pass `options` for a select or `rows` for a textarea.
 */
const FormField = ({
  id,
  label,
  error,
  required = false,
  options,
  placeholder,
  rows,
  type = "text",
  ...props
}) => {
  const errorId = `${id}-error`;
  const shared = {
    id,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
    "aria-required": required,
    className: `w-full px-4 py-3 bg-white text-gray-900 placeholder:text-gray-500 border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:border-transparent disabled:opacity-60 disabled:cursor-not-allowed ${
      error
        ? "border-red-500 focus:ring-red-500"
        : "border-gray-300 hover:border-gray-400 focus:ring-blue-500"
    }`,
    ...props,
  };

  let control;
  if (options) {
    control = (
      <select {...shared}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  } else if (rows) {
    control = (
      <textarea
        {...shared}
        rows={rows}
        maxLength={MESSAGE_MAX}
        placeholder={placeholder}
        style={{ resize: "vertical" }}
      />
    );
  } else {
    control = <input {...shared} type={type} placeholder={placeholder} />;
  }

  return (
    <div className="text-left">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-2">
        {label}
        {required ? (
          <span className="text-red-600" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-gray-500"> (optional)</span>
        )}
      </label>
      {control}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormField;
