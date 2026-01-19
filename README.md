Food Ordering Platform (Full-Stack)
A performance-focused web application built to demonstrate global state management and asynchronous data flow in a modern JavaScript ecosystem.

🛠 Technical Core
Frontend: React.js (Functional Components & Hooks)

State Management: React Context API (Provider/Consumer pattern for global cart synchronization)

Styling: Responsive CSS3 with a focus on UI/UX best practices

Backend: Node.js & Express.js REST API

Communication: Asynchronous Fetch API with JSON payload validation

🚀 Key Engineering Challenges
Global State Efficiency: Leveraged Context API to maintain a single source of truth for the shopping cart, eliminating prop-drilling across the component tree.

UI State Management: Implemented Conditional Rendering and local state logic to handle a complex, multi-step checkout modal without requiring page reloads.

Data Integrity: Developed a custom backend endpoint to parse and validate incoming order objects, ensuring server-side data consistency.

📂 Installation & Setup
Clone the repository and install dependencies: npm install

Start the development environment: npm run dev

Launch the backend server via Node.js to enable order processing.
