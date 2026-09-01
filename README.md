# React + Redux Toolkit Project

A modern React application built with **Vite**, **Redux Toolkit** for state management, and pre-configured for deployment via **GitHub Pages**.

---

## 📌 Project Overview

This project is a React and Redux Toolkit implementation focused on asynchronous data fetching and state management. Key highlights of the app include:

- **Product Showcase & E-Commerce Flow:** Fetches real-time product data (via Fake Store API) using Redux Toolkit's asynchronous `createAsyncThunk` action creators.
- **Interactive UI Components:** Displays product lists with detailed attributes (images, titles, prices, descriptions, and ratings) along with interactive action buttons ("Add to Cart", "Buy Now").
- **State Management Architecture:** Demonstrates modern state patterns using Redux Toolkit Slices, store configuration, and React-Redux `Provider` integration. Includes additional modular components like a counter for baseline state manipulation learning.

---

## 🚀 Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **State Management:** [Redux Toolkit](https://redux-toolkit.js.org/) & [React-Redux](https://react-redux.js.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Linting:** [ESLint 9](https://eslint.org/) (Flat Config)
- **Deployment:** [gh-pages](https://www.npmjs.com/package/gh-pages)

---

## 🛠️ Getting Started

### Prerequisites

Ensure you have Node.js installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)


2. Navigate into the project directory:
   cd your-repo-name

3. Install dependencies:

npm install 


Available Scripts
In the project directory, you can run the following commands:

npm run dev

Runs the app in development mode using Vite. Open http://localhost:5173 to view it in your browser.

npm run build

Builds the app for production to the dist folder.

npm run preview

Locally previews the production build.

npm run lint

Runs ESLint to check for code quality and formatting issues.

npm run deploy

Automatically builds the app (predeploy) and deploys the contents of the dist directory to GitHub Pages.

🌐 Deployment
This project is configured to deploy directly to GitHub Pages.

To deploy your application:

Bash
npm run deploy
Note: Ensure your homepage field in package.json or your Vite base path in vite.config.js is set to your repository's subpath if required for GitHub Pages.
