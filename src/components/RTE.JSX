import React from "react";
import { Editor } from "@tinymce/tinymce-react";
import { Controller } from "react-hook-form";

/**
 * RTE (Real-Time Editor) Component
 * 
 * This component wraps the TinyMCE editor and integrates it with react-hook-form
 * using the Controller component. It allows for a rich text editing experience
 * within a form.
 * 
 * @param {Object} props - The component props
 * @param {string} props.name - The name of the form field (default: "content")
 * @param {Object} props.control - The control object from react-hook-form
 * @param {string} props.label - The label to display above the editor
 * @param {string} props.defaultValue - The initial content of the editor
 */
export default function RTE({ name, control, label, defaultValue = "" }) {
  return (
    <div className="w-full">
      {/* conditionally render label if provided */}
      {label && <label className="inline-block mb-1 pl-1">{label}</label>}

      {/* 
        Controller component from react-hook-form is used here because TinyMCE 
        is an uncontrolled component by default. Controller allows us to bridge 
        it with the form state managed by react-hook-form.
      */}
      <Controller
        name={name || "content"}
        control={control} // Pass the control object from useForm hook parent
        render={({ field: { onChange } }) => (
          // The TinyMCE Editor component
          <Editor
            initialValue={defaultValue}
            init={{
              initialValue: defaultValue,
              height: 500,
              menubar: true, // Show the menu bar
              // List of plugins to be loaded
              plugins: [
                "image",
                "advlist",
                "autolink",
                "lists",
                "link",
                "image",
                "charmap",
                "preview",
                "anchor",
                "searchreplace",
                "visualblocks",
                "code",
                "fullscreen",
                "insertdatetime",
                "media",
                "table",
                "code",
                "help",
                "wordcount",
                "anchor",
              ],
              // Toolbar configuration
              toolbar:
                "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent |removeformat | help",
              content_style:
                "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
            }}
            // Update the form state when the editor content changes
            onEditorChange={onChange}
          />
        )}
      />
    </div>
  );
}
