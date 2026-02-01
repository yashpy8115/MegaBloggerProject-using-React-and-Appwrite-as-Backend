import React from "react";

/**
 * Button Component
 * A reusable button component that accepts custom styles and properties.
 *
 * @param {string} children - The text or content to be displayed inside the button.
 * @param {string} type - The type of button (e.g., 'button', 'submit'). Default is 'button'.
 * @param {string} bgColor - Background color class (Tailwind CSS). Default is 'bg-blue-600'.
 * @param {string} textColor - Text color class (Tailwind CSS). Default is 'text-white'.
 * @param {string} className - Additional custom classes.
 * @param {object} props - Other properties to be spread onto the button element (e.g., onClick).
 */
function Button({
  children,
  type = "button",
  bgColor = "bg-blue-600",
  textColor = "text-white",
  className = "",
  ...props
}) {
  return (
    <button
      className={`px-4 py-2 rounded-lg ${bgColor} ${textColor} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
