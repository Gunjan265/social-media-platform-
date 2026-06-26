📌 Social Media Platform (Node.js + JSON Database)

A full-stack social media web application built using Node.js, Express, and JSON files (no SQL database required). This project includes authentication, posts, likes, comments, and follow system.

🚀 Features
🔐 User Registration & Login (JWT Authentication)
📝 Create & View Posts
❤️ Like / Unlike Posts
💬 Comment System
👥 Follow / Unfollow Users
👤 User Profile Page
📊 Followers & Following Count
📂 JSON-based storage (No MySQL/MongoDB required)
🛠️ Tech Stack
Node.js
Express.js
JSON (File-based Database)
HTML, CSS, JavaScript (Frontend)
bcryptjs (Password hashing)
jsonwebtoken (Authentication)
uuid (Unique IDs)
📁 Project Structure
Social Media Platform/
│
├── server.js
├── package.json
├── routes/
│   ├── auth.js
│   ├── posts.js
│   ├── comments.js
│   ├── follow.js
│   ├── users.js
│
├── utils/
│   └── database.js
│
├── data/
│   ├── users.json
│   ├── posts.json
│   ├── comments.json
│   ├── followers.json
│   ├── likes.json
│
├── public/
│   ├── index.html
│   ├── login.html
│   ├── home.html
│   ├── profile.html
│   ├── script.js
│   ├── style.css
⚙️ Installation & Setup
1️⃣ Clone Repository
git clone https://github.com/your-username/social-media-platform.git
2️⃣ Install Dependencies
npm install
3️⃣ Run Server
node server.js
4️⃣ Open in Browser
http://localhost:3000
