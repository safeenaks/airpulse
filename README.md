# 🌍 AirPulse

**AirPulse** is a MERN Stack web application that enables users to crowd-source localized **Air Quality Index (AQI)** data, helping overcome the limitations of fixed air quality monitoring stations.

By allowing users to submit AQI readings along with their location, AirPulse aims to provide a more detailed and real-time view of air quality across different regions.

---

## 🚀 Features (Planned)

- 👤 User Authentication (JWT)
- 📍 Submit location-based AQI reports
- 🌎 Interactive map displaying AQI reports
- 📊 Real-time AQI visualization
- 📸 Optional image upload for validation
- 🔍 Search and filter AQI reports
- 📱 Responsive web application
- 📈 Community-driven air quality monitoring

---

## 🛠 Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Authentication
- JSON Web Token (JWT)
- bcrypt.js

---

## 📂 Project Structure

```
airpulse/
│
├── client/                 # React Frontend
│
├── server/                 # Express Backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/airpulse.git
cd airpulse
```

---

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder.

```env
PORT=5001
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

Start the backend server:

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

---

## 📌 Current Progress

- ✅ MERN project initialized
- ✅ Express server setup
- ✅ MongoDB Atlas connected
- ✅ Environment configuration completed
- ⏳ User Authentication (In Progress)
- ⏳ AQI Reporting Module
- ⏳ Interactive Map Integration
- ⏳ Mobile Responsive UI

---

## 🎯 Project Goal

Traditional air quality monitoring relies on a limited number of fixed monitoring stations, leaving many areas without accurate local air quality information.

AirPulse aims to build a community-driven platform where users can contribute localized AQI readings, enabling a richer and more accessible air quality monitoring network.

---

## 🤝 Contributing

Contributions, feature requests, and suggestions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👩‍💻 Developer

**Safeena K S**

Built with ❤️ using the MERN Stack.
