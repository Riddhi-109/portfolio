const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static('public'));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.log('MongoDB connection error:', err));

// Portfolio data (moved from routes)
const portfolioData = {
    name: "Riddhi Pawar",
    title: "Full Stack Developer",
    about: "Passionate developer with expertise in JavaScript, Node.js, and modern web technologies. I love creating efficient, scalable solutions and learning new technologies.",
    skills: [
        { name: "JavaScript", level: 90 },
        { name: "Node.js", level: 85 },
        { name: "React", level: 80 },
        { name: "MongoDB", level: 75 },
        { name: "CSS3", level: 85 },
        { name: "HTML5", level: 95 },
        { name: "Express.js", level: 88 },
        { name: "Git", level: 82 }
    ],
    projects: [
        {
            title: "E-Commerce Platform",
            description: "Full-stack e-commerce solution with React and Node.js",
            technologies: ["React", "Node.js", "MongoDB", "Express"],
            github: "https://github.com/username/project1",
            live: "https://project1.demo.com",
            image: "/images/project1.jpg"
        },
        {
            title: "Task Management App",
            description: "Real-time task management application with drag & drop functionality",
            technologies: ["Vue.js", "Express", "Socket.io", "MongoDB"],
            github: "https://github.com/username/project2",
            live: "https://project2.demo.com",
            image: "/images/project2.jpg"
        },
        {
            title: "Weather Dashboard",
            description: "Responsive weather application with forecast and location services",
            technologies: ["JavaScript", "API Integration", "CSS3", "HTML5"],
            github: "https://github.com/username/project3",
            live: "https://project3.demo.com",
            image: "/images/project3.jpg"
        }
    ],
    experience: [
        {
            company: "Tech Solutions Inc.",
            position: "Senior Developer",
            period: "2022 - Present",
            description: "Led team of 5 developers in building scalable web applications"
        },
        {
            company: "Web Innovators",
            position: "Full Stack Developer",
            period: "2020 - 2022",
            description: "Developed and maintained multiple client websites and applications"
        }
    ]
};

// Make portfolio data available to all routes
app.use((req, res, next) => {
    res.locals.portfolio = portfolioData;
    next();
});

// Routes
app.use('/', require('./routes/index'));
app.use('/contact', require('./routes/contact'));

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('error', { 
        error: err,
        title: 'Server Error - 500'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('404', { 
        title: 'Page Not Found - 404'
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📁 Environment: ${process.env.NODE_ENV}`);
});