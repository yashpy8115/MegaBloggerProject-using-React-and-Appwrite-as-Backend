import React, { useId } from "react";

/**
 * Input Component
 * A reusable input component utilizing React.forwardRef to pass refs to the input element.
 * This ensures compatibility with libraries like react-hook-form.
 *
 * @param {string} label - Optional label for the input field.
 * @param {string} type - Input type (e.g., 'text', 'password'). Default is 'text'.
 * @param {string} className - Additional CSS classes.
 * @param {object} props - Other standard input attributes.
 * @param {ref} ref - The ref forwarded to the underlying input element.
 */
const Input = React.forwardRef(function Input(
  { label, type = "text", className = "", ...props },
  ref // The ref passed from the parent component
) {
  // Generate a unique ID for accessibility mapping between label and input
  const id = useId();
  
  return (
    <div className="w-full">
      {/* Conditionally render label if provided */}
      {label && (
        <label className="inline-block pl-1 mb-1" htmlFor={id}>
          {label}
        </label>
      )}
      <input
        type={type}
        className={`px-3 py-2 rounded-lg bg-white text-black outline-none
             focus:bg-gray-400 duration-200 border border-gray-300 
             w-full${className}`}
        ref={ref} // Attach ref to the input element
        {...props} // Spread other props (e.g., onChange, onBlur)
        id={id} // Associate input with the label via generic ID
      />
    </div>
  );
});

export default Input;
