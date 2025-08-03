# 📊 Dynamic Graph Generator
## About
#### This is a dynamic React application that allows users to create various types of graphs from manually entered data or by uploading a CSV file. The application is built with a focus on a clean, modern UI, using a "glass morphic" design and ensuring full responsiveness for all devices.

## ✨ Features
* Interactive Graph Selection: Start by choosing from four different graph types: Bar, Line, Scatter, and Pie.

* Dynamic Data Entry: Easily add and remove data points with a responsive form.

* CSV File Upload: Upload data directly from a .csv file to quickly generate complex charts(For bar and pie graph).

* Real-time Validation: The application provides instant feedback and validation to guide you in creating valid charts.

* Responsive Design: The interface and charts automatically adapt to fit any screen size, from mobile phones to desktops.

* Visually Appealing: The app uses a bit of a user friendly interface.

## 🚀 Technologies Used
* ⚛️ React – Component-based UI library

* ⚡ Vite – Lightning-fast dev server and bundler

* 💨 Tailwind CSS – Utility-first styling framework

* 📈 Chart.js + react-chartjs-2 – For rendering data-driven charts

* 🔔 React Toastify – Elegant toast notifications

## 📦 Project Structure
The project is organized into a modular and maintainable structure:

```
graph-app/
├── public/
│ └── vite.svg
├── src/
│ ├── assets/
│ │ ├── bar.jpg
│ │ ├── line.jpg
│ │ ├── pie.jpg
│ │ └── scatter.jpg
│ ├── components/
│ │ ├── ChartSelector.jsx
│ │ ├── DataPointInputs.jsx
│ │ ├── FileUploader.jsx
│ │ ├── GraphCanvas.jsx
│ │ └── GraphForm.jsx
│ ├── App.jsx
│ ├── index.css
│ └── main.jsx
├── .gitignore
├── eslint.config.js
├── package.json
├── package-lock.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
└── vite.config.js

```
## 🔧 Installation and Setup
To get started with the project, follow these steps:

### 1. clone the repository:

```
git clone https://github.com/Devadevan-B-P/Dynamic_Graph_Generator.git
cd Dynamic_Graph_Generator

```
### 2. Install dependencies:
```
npm install
```
### 3. Run the development server:
```
npm run dev
```
The application will be available at http://localhost:5173.

## 📬 Feedback or Contributions
Feel free to open issues, suggest features, or submit pull requests!