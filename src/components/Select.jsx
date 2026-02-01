import React, { useId } from "react";

/**
 * Select Component
 * A reusable dropdown component using React.forwardRef for integration with form libraries.
 *
 * @param {Array} options - Array of string options for the dropdown menu.
 * @param {string} label - Label for the select input.
 * @param {string} className - Custom CSS classes.
 * @param {object} props - Additional properties.
 * @param {ref} ref - Ref forwarded to the select element.
 */
function Select({ options, label, className = "", ...props }, ref) {
  const id = useId();
  
  return (
    <div className="w-full">
      {/* Only render label if it is provided */}
      {label && <label htmlFor={id} className=""></label>}
      <select
        {...props}
        id={id}
        ref={ref}
        className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}
      >
        {/* Map through the options array to create option elements */}
        {options?.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

// Wrap component with forwardRef to allow parent components to access the DOM node
export default React.forwardRef(Select);
