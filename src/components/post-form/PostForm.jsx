import React, { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { Button, Input, RTE, Select } from "../index";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

// PostForm component
// This component handles the creation and updating of posts.
// It uses react-hook-form for form management and Appwrite for backend services.
export default function PostForm({ post }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  // Initialize the form with default values.
  // If a 'post' prop is provided, we populate the form with its data (for editing).
  // Otherwise, we set default empty values (for creating a new post).
  const { register, handleSubmit, watch, setValue, control, getValues } =
    useForm({
      defaultValues: {
        title: post?.title || "",
        slug: post?.$id || "",
        content: post?.content || "",
        status: post?.status || "active",
      },
    });

  const navigate = useNavigate();
  // Get the current user's data from the Redux store (with safe fallback)
  const userData = useSelector((state) => state.auth?.userData);

  // submit function
  // Handles form submission for both creating and updating posts.
  const submit = async (data) => {
    setLoading(true);
    setError("");
    
    try {
      console.log("PostForm :: submit :: Starting submission", data);
      console.log("PostForm :: submit :: User data", userData);
      
      if (post) {
        // --- UPDATE EXISTING POST ---
        
        // 1. Check if a new image was uploaded.
        // If 'data.image' exists and has a file, upload it to Appwrite storage.
        const file = data.image?.[0]
          ? await appwriteService.uploadFile(data.image[0])
          : null;

        // 2. If a new file was uploaded, delete the old featured image to save space cleanup.
        if (file) {
          appwriteService.deleteFile(post.featuredImage);
        }

        // 3. Update the post document in the Appwrite database.
        // We update the post with the new data and the new image ID (if a new image was uploaded).
        const dbPost = await appwriteService.updatePost(post.$id, {
          ...data,
          featuredImage: file ? file.$id : post.featuredImage,
        });

        // 4. Redirect the user to the updated post's page.
        if (dbPost) {
          console.log("PostForm :: submit :: Post updated successfully", dbPost);
          navigate(`/post/${dbPost.$id}`);
        }
      } else {
        // --- CREATE NEW POST ---
        
        // 1. Check if the image array exists and has a file at index 0 (required for new posts)
        if (data.image && data.image[0]) {
          // Upload the file to Appwrite storage
          console.log("PostForm :: submit :: Uploading file...");
          const file = await appwriteService.uploadFile(data.image[0]);

          if (file) {
            const fileId = file.$id;
            console.log("PostForm :: submit :: File uploaded", fileId);

            // 2. Create the post document in the database
            // Include the userId from the Redux store to associate the post with the user.
            const dbPost = await appwriteService.createPost({
              title: data.title,
              slug: data.slug,
              content: data.content,
              featuredImage: fileId,
              status: data.status,
              userId: userData?.$id,
            });

            // 3. Redirect to the new post view upon success
            if (dbPost) {
              console.log("PostForm :: submit :: Post created successfully", dbPost);
              navigate(`/post/${dbPost.$id}`);
            } else {
              setError("Failed to create post. Please try again.");
            }
          } else {
            setError("Failed to upload image. Please try again.");
          }
        } else {
          // Handle the case where no image was provided
          setError("Please select an image for your post.");
        }
      }
    } catch (error) {
      console.error("PostForm :: submit :: error", error);
      setError(error.message || "An error occurred while submitting the post.");
    } finally {
      setLoading(false);
    }
  };

  // slugTransform function
  // Transforms the title into a URL-friendly slug.
  // Example: "Hello World!" -> "hello-world"
  const slugTransform = useCallback((value) => {
    if (value && typeof value === "string")
      return value
        .trim()
        .toLowerCase()
        // Replace everything that is NOT (letters, numbers, space) with a hyphen
        .replace(/[^a-zA-Z\d\s]+/g, "-")
        // Replace spaces with hyphens
        .replace(/\s/g, "-");

    return "";
  }, []);

  // React.useEffect
  // Watches the 'title' field. whenever it changes, we auto-generate the slug.
  // This provides a better UX so users don't have to type the slug manually.
  React.useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title") {
        setValue("slug", slugTransform(value.title), 
        { shouldValidate: true });
      }
    });

    // Cleanup subscription on unmount
    return () => subscription.unsubscribe();
  }, [watch, slugTransform, setValue]);

  return (
    // Form Layout
    // split into two columns:
    // Left (2/3): Title, Slug, Content (RTE)
    // Right (1/3): Featured Image upload/preview, Status select, Submit button
    <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
      <div className="w-2/3 px-2">
        <Input
          label="Title :"
          placeholder="Title"
          className="mb-4"
          {...register("title", { required: true })}
        />
        <Input
          label="Slug :"
          placeholder="Slug"
          className="mb-4"
          {...register("slug", { required: true })}
          onInput={(e) => {
            // Also allow manual editing of the slug, but transform it on the fly
            setValue("slug", slugTransform(e.currentTarget.value), {
              shouldValidate: true,
            });
          }}
        />
        <RTE
          label="Content :"
          name="content"
          control={control}
          defaultValue={getValues("content")}
        />
      </div>
      <div className="w-1/3 px-2">
        <Input
          label="Featured Image :"
          type="file"
          className="mb-4"
          accept="image/png, image/jpg, image/jpeg, image/gif"
          {...register("image", { required: !post })}
        />
        {/* If editing an existing post, show the current featured image preview */}
        {post && (
          <div className="w-full mb-4">
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
              className="rounded-lg"
            />
          </div>
        )}
        <Select
          options={["active", "inactive"]}
          label="Status"
          className="mb-4"
          {...register("status", { required: true })}
        />
        
        {/* Error message display */}
        {error && (
          <p className="text-red-500 text-sm mb-4 p-2 bg-red-100 rounded">
            {error}
          </p>
        )}
        
        <Button
          type="submit"
          bgColor={post ? "bg-green-500" : "bg-blue-600"}
          className="w-full"
          disabled={loading}
        >
          {loading ? "Submitting..." : (post ? "Update" : "Submit")}
        </Button>
      </div>
    </form>
  );
}
