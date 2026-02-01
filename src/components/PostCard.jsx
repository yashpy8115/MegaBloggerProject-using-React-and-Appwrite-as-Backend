import React from 'react';
import appwriteService from "../appwrite/config";
import { Link } from "react-router-dom";

/**
 * PostCard Component
 * Displays a summary card for a blog post with a featured image and title.
 * The card is clickable and links to the full post description.
 *
 * @param {string} $id - The unique ID of the post (provided by Appwrite).
 * @param {string} title - The title of the post.
 * @param {string} featuredImage - The file ID of the featured image (stored in Appwrite Storage).
 */
function PostCard({ $id, title, featuredImage }) {
  return (
    // Link component wraps the card to make the entire area clickable
    // Navigates to the dynamic route `/post/{$id}`
    <Link to={`/post/${$id}`}>
      <div className="w-full bg-gray-100 rounded-xl p-4">
        <div className="w-full justify-center mb-4">
          {/* 
            Display the featured image using Appwrite's getFilePreview method.
            This fetches a preview of the image file associated with the post.
          */}
          <img
            src={appwriteService.getFilePreview(featuredImage)}
            alt={title}
            className="rounded-xl"
          />
        </div>
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
    </Link>
  );
}

export default PostCard;
