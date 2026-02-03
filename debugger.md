# 🐛 Debug Guide: MegaBlog with Appwrite

This document explains all the errors encountered in the MegaBlog application and how they were resolved.

---

## Table of Contents

1. [Redux Store Error](#1-redux-store-error)
2. [Appwrite 404 Project Not Found](#2-appwrite-404-project-not-found)
3. [Header Component Crash](#3-header-component-crash)
4. [Appwrite 401 Unauthorized Error](#4-appwrite-401-unauthorized-error)
5. [Logo Not Displaying](#5-logo-not-displaying)
6. ["Login to Read Posts" Always Showing](#6-login-to-read-posts-always-showing)
7. [AllPosts/AddPost 404 Errors](#7-allpostsaddpost-404-errors)
8. [Infinite Re-render in AllPosts](#8-infinite-re-render-in-allposts)

---

## 1. Redux Store Error

### Error Message
```
Store does not have a valid reducer. Make sure the argument passed to combineReducers is an object whose values are reducers.
```

### Cause
The Redux store in `src/store/store.js` was created with an **empty reducer object**. No slices were connected to the store.

### Before (Broken)
```javascript
import {configureStore} from '@reduxjs/toolkit'

const store = configureStore({
    reducer:{
        // Empty! No reducers connected
    }
})
```

### After (Fixed)
```javascript
import {configureStore} from '@reduxjs/toolkit'
import authSliceReducer from './authSlice'

const store = configureStore({
    reducer:{
        auth: authSliceReducer,  // ✅ authSlice is now connected
    }
})
```

### Lesson Learned
Always ensure your Redux slices are **imported** and **added to the store's reducer object**.

---

## 2. Appwrite 404 Project Not Found

### Error Message
```
AppwriteException: Project with the requested ID could not be found. 
Please check the value of the X-Appwrite-Project header.
```

### Cause
There was a **mismatch between environment variable names** in `.env` and `conf.js`.

| `.env` file uses | `conf.js` was looking for |
|-----------------|---------------------------|
| `VITE_APPWRITE_PROJECT_ID` | `VITE_PROJECT_ID` |
| `VITE_APPWRITE_DATABASE_ID` | `VITE_DATABASE_ID` |
| ... | ... |

### Before (Broken - conf.js)
```javascript
const conf = {
  appwriteUrl: String(import.meta.env.VITE_APPWRITE_URL),
  appwriteProjectId: String(import.meta.env.VITE_PROJECT_ID), // ❌ Wrong name
  // ...
};
```

### After (Fixed - conf.js)
```javascript
const conf = {
  appwriteUrl: String(import.meta.env.VITE_APPWRITE_URL),
  appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID), // ✅ Matches .env
  appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
  appwriteCollectionId: String(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
  appwriteBucketId: String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
};
```

### Lesson Learned
Always double-check that your `.env` variable names **exactly match** what you're importing in your config file.

---

## 3. Header Component Crash

### Error Message
```
TypeError: Cannot read properties of undefined (reading 'status')
    at Header.jsx:14:56
```

### Cause
The Header component tried to access `state.auth.status`, but `state.auth` was `undefined` because:
1. The Redux store had no `auth` reducer (see Error #1)
2. No safety check was in place for undefined state

### Before (Broken)
```javascript
const authStatus = useSelector((state) => state.auth.status);
```

### After (Fixed)
```javascript
const authStatus = useSelector((state) => state.auth?.status ?? false);
```

### Explanation
- `?.` (Optional Chaining) - If `state.auth` is undefined, returns undefined instead of crashing
- `?? false` (Nullish Coalescing) - If the result is null/undefined, default to `false`

### Files Fixed
- `src/components/Header/Header.jsx`
- `src/components/AuthLayout.jsx`
- `src/pages/Post.jsx`
- `src/components/post-form/PostForm.jsx`

---

## 4. Appwrite 401 Unauthorized Error

### Error Message
```
Failed to load resource: the server responded with a status of 401
AppwriteException: User (role: guests) missing scopes (["account"])
```

### Cause
This is **NOT a bug**! This is the **expected response** from Appwrite when no user is logged in.

When your app loads, it calls `authService.getCurrentUser()` to check if someone is logged in. If no session exists, Appwrite returns a 401 error.

### Solution
The `auth.js` file already handles this gracefully:

```javascript
getCurrentUser = async () => {
  try {
    return await this.account.get();
  } catch (error) {
    // This is expected if no user is logged in
    // We just return null below instead of crashing
  }
  return null;
};
```

### Lesson Learned
A 401 error on page load is normal for **guest visitors**. Make sure your code handles it gracefully.

---

## 5. Logo Not Displaying

### Issue
The header and footer showed "Logo" text instead of an actual image.

### Before (Broken)
```javascript
function Logo({width ='100px'}) {
  return (
    <div>Logo</div>  // ❌ Just text
  )
}
```

### After (Fixed)
```javascript
import reactLogo from '../assets/react.svg'

function Logo({width = '100px'}) {
  return (
    <img 
      src={reactLogo} 
      alt="Logo" 
      style={{ width }} 
      className="hover:opacity-80 transition-opacity"
    />
  )
}
```

### Lesson Learned
Always import and use actual image assets instead of placeholder text.

---

## 6. "Login to Read Posts" Always Showing

### Issue
Even when logged in, the Home page showed "Login to read posts" when there were no posts.

### Cause
The component only checked if `posts.length === 0`, but didn't check **why** - was it because no posts exist, or because the user wasn't logged in?

### After (Fixed)
```javascript
import { useSelector } from "react-redux";

function Home() {
  const authStatus = useSelector((state) => state.auth?.status ?? false);
  
  if (posts.length === 0) {
    return (
      <h1>
        {authStatus 
          ? "No posts yet. Create your first post!"  // Logged in
          : "Login to read posts"                     // Not logged in
        }
      </h1>
    );
  }
}
```

---

## 7. AllPosts/AddPost 404 Errors

### Issue
Clicking "All Posts" or "Add Post" in the navigation resulted in a 404 error.

### Cause #1: Route Path Mismatch
The Header component linked to `/add-post`, but `main.jsx` had the route as `/add-posts`.

### Before (main.jsx)
```javascript
{ path: "/add-posts", element: <AddPost/> }  // ❌ "add-posts" with 's'
```

### After (main.jsx)
```javascript
{ path: "/add-post", element: <AddPost/> }   // ✅ "add-post" matches Header
```

### Cause #2: Wrong Authentication Value
The `authentication` prop was set to an empty string `""` instead of `true`.

### Before
```javascript
<Protected authentication={""}>  // ❌ Empty string is falsy but causes issues
```

### After
```javascript
<Protected authentication={true}>  // ✅ Boolean true for protected routes
```

---

## 8. Infinite Re-render in AllPosts

### Issue
The AllPosts page caused the browser to freeze and spam API requests.

### Cause
The API call was placed **outside** of `useEffect`, causing it to run on every render:

### Before (Broken)
```javascript
function AllPosts() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {}, []);  // Empty useEffect does nothing!
  
  // ❌ This runs on EVERY render, not just once!
  appwriteService.getPosts([]).then((posts) => {
    if (posts) {
      setPosts(posts.documents);  // This triggers a re-render...
    }
  });
  // ...which runs this code again, creating an infinite loop!
}
```

### After (Fixed)
```javascript
function AllPosts() {
  const [posts, setPosts] = useState([]);
  
  useEffect(() => {
    // ✅ Now runs only ONCE when component mounts
    appwriteService.getPosts().then((posts) => {
      if (posts) {
        setPosts(posts.documents);
      }
    });
  }, []);  // Empty dependency array = run once
}
```

### Lesson Learned
**Always place async operations inside `useEffect`**, not directly in the component body.

---

## 🔧 Quick Reference: Common Fixes

| Problem | Solution |
|---------|----------|
| `Cannot read properties of undefined` | Add optional chaining: `state.auth?.status` |
| Redux store not working | Check that reducers are imported and added to store |
| Environment variables not loading | Restart dev server after changing `.env` |
| 401 error on page load | Normal for guests - handle in try/catch |
| Route 404 errors | Check that paths in router match Link components |
| Infinite re-renders | Move API calls inside `useEffect` |
| Submit button not working | Check userData structure in Redux dispatch |
| TinyMCE warning | Add API key to `.env` and use in Editor component |

---

## 9. Submit Button Not Working (PostForm)

### Issue
Clicking the Submit button in the Add Post form did nothing - no errors, no action.

### Cause
The `userData` was nested incorrectly in Redux. In `App.jsx`, the login dispatch was:

### Before (Broken - App.jsx)
```javascript
dispatch(login({ userData }));  // ❌ Creates { userData: { userData: <data> } }
```

When the form tried to access `userData.$id`, it was actually accessing `{ userData: <data> }.$id` which is undefined!

### After (Fixed - App.jsx)
```javascript
dispatch(login(userData));  // ✅ Passes userData directly
```

### Lesson Learned
Be careful with object shorthand syntax. `{ userData }` creates `{ userData: userData }`, not just the value.

---

## 10. TinyMCE "Domain Not Registered" Warning

### Issue
TinyMCE editor showed a warning about the domain not being registered.

### Solution
1. Add API key to `.env`:
```env
VITE_TINYMCE_API_KEY="your_api_key_here"
```

2. Add to `conf.js`:
```javascript
tinyMCEApiKey: String(import.meta.env.VITE_TINYMCE_API_KEY),
```

3. Use in `RTE.jsx`:
```jsx
<Editor
  apiKey={conf.tinyMCEApiKey}
  // ... other props
/>
```

### Lesson Learned
Third-party services like TinyMCE often require API keys. Store them in environment variables for security.

---

## 📚 Helpful Resources

- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [Appwrite Documentation](https://appwrite.io/docs)
- [React Router v6 Guide](https://reactrouter.com/en/main)
- [React useEffect Hook](https://react.dev/reference/react/useEffect)
- [TinyMCE Documentation](https://www.tiny.cloud/docs/)

---

## 11. Posts Not Appearing in "All Posts"

### Issue
You created a post successfully, but it doesn't show up on the "All Posts" page.

### Cause
The "All Posts" page uses a query: `Query.equal("status", "active")`.
Appwrite **requires an Index** for any attribute you filter by. If you haven't created an index for the `status` attribute in your Appwrite Console, the query fails.

### Temporary Fix (Code)
Pass an empty array to `getPosts` to bypass the filter:
```javascript
// src/pages/AllPosts.jsx
appwriteService.getPosts([]).then(...) 
```

### Permanent Fix (Appwrite Console)
1. Go to **Databases** -> **Your Database** -> **Collection** (articles)
2. Click on the **Indexes** tab
3. Create a new Index:
   - **Key:** `status`
   - **Type:** `Key`
   - **Attribute:** `status`

---

*Last updated: February 3, 2026*

