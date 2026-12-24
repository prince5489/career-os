export const Textarea = ({
  label,
  id,
  rows = 4,
  placeholder,
  value = "",
  onChange,
  error,
  helperText,
  maxLength,
  showCount = false,
  className = "",
  required = false,
  disabled = false,
  ...props
}) => {
  return (
    <div className="w-full">
      <div className="mb-1.5 flex items-center justify-between">
        {label && (
          <label
            htmlFor={id}
            className="block text-xs font-medium text-gray-700"
          >
            {label}
            {required && <span className="ml-1 text-red-500">*</span>}
          </label>
        )}

        {showCount && (
          <span className="text-xs text-gray-400">
            {value ? value.length : 0}
            {maxLength ? ` / ${maxLength}` : " characters"}
          </span>
        )}
      </div>

      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        disabled={disabled}
        required={required}
        className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-50 disabled:text-gray-400 ${
          error
            ? "border-red-300 focus:border-red-600 focus:ring-red-100"
            : "border-gray-300 hover:border-gray-400"
        } ${className}`}
        {...props}
      />

      {error ? (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      ) : helperText ? (
        <p className="mt-1 text-xs text-gray-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
};

export default Textarea;
