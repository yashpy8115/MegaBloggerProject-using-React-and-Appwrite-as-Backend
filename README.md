# 📝 MegaBlog (Powered by AppWrite)

Welcome to **MegaBlog**! This is a modern, feature-rich blogging application built with React and AppWrite. It's designed to show how to build production-grade applications with a solid architecture.

---

## 👶 For Kids: "The Magic Notebook"
Imagine you have a **Magic Notebook** (this website).
- **You (The User):** You can write stories and draw pictures in it.
- **The Lock (Auth):** Only YOU can open your notebook because you have a special key (Password).
- **The Robot Keeper (AppWrite):** There is a friendly robot who keeps all the notebooks safe in a big library. When you want to read your story again, you ask the robot, and he brings it to you instantly!
- **The Building Blocks (React):** We built this notebook using special Lego bricks called "Components" so we can easily add new pages or buttons whenever we want.

---

## 🧑‍🤝‍🧑 For Non-Tech Friends: "What does it actually do?"
MegaBlog is a fully functional **blogging platform**, similar to Medium or WordPress, but simpler and faster.
- **Secure Login:** You can sign up and log in securely.
- **Create & Share:** You can write articles, upload cover images, and publish them for the world to see.
- **Read:** Visitors can browse through a collection of interesting posts.
- **Reliable:** It not only runs on your computer but uses a powerful backend (AppWrite) to make sure your data is never lost, even if you close the browser.

---

## 👨‍💻 For Techies: "The Architecture"
This project is a **Single Page Application (SPA)** built with **Vite + React**. It demonstrates a scalable architecture separating concerns cleanly.

### 🚀 Tech Stack
- **Frontend:** React.js (with Hooks)
- **Build Tool:** Vite
- **Styling:** TailwindCSS v4
- **Backend as a Service (BaaS):** AppWrite (Auth, Database, Storage)
- **State Management:** Redux Toolkit
- **Routing:** React Router DOM
- **Forms:** React Hook Form
- **Editor:** TinyMCE

### 🏗️ File Structure & Responsibility

| File / Folder | Role & Responsibility |
| :--- | :--- |
| **`src/conf/conf.js`** | **Configuration Manager.** Instead of using raw `process.env` or `import.meta.env` everywhere, we export a clean config object. This prevents app crashes if an environment variable is missing or empty ensuring type safety (converting to String). |
| **`src/appwrite/auth.js`** | **Authentication Service.** A dedicated class helper that wraps AppWrite's auth methods (`login`, `createAccount`, `logout`). This follows the **Adapter Pattern**—if we switch from AppWrite to Firebase later, we only change this file, not the UI! |
| **`src/store/`** | **State Management.** Contains `store.js` (Redux store) and `authSlice.js` (tracks if user is logged in). This allows any component to know the current user's status without prop drilling. |
| **`src/components/`** | **UI Building Blocks.** Contains reusable elements like `Header`, `Footer`, `Button`, `Input`, etc. Components are built to be generic and reusable. |
| **`src/App.jsx`** | **The Root Component.** It handles the initial logic: "Is the user logged in?" It shows a loading spinner until it confirms the user's session with AppWrite. |
| **`src/main.jsx`** | **Entry Point.** Wraps the entire application with `Provider` (Redux) and `RouterProvider` (Routing) so data flows correctly. |

---

## 🛠️ Setup & Environmental Variables
To run this project locally, you must create a `.env` file in the root directory.

**Required `.env` Variables:**
```env
VITE_APPWRITE_URL="test environment"
VITE_PROJECT_ID=""
VITE_DATABASE_ID=""
VITE_COLLECTION_ID=""
VITE_BUCKET_ID=""
```
*Note: This project is configured to strictly look for these variable names in `src/conf/conf.js`.*

## 🏃‍♂️ How to Run
1. **Install Dependencies:**
   ```bash
   npm install
   ```
2. **Run Development Server:**
   ```bash
   npm run dev
   ```
