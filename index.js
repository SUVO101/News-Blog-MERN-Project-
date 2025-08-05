const express = require('express');
const app = express();
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');
const mongoose = require('mongoose');
const dotenv = require('dotenv').config();
const cookieParser = require('cookie-parser');
const ejsLayouts = require('express-ejs-layouts');
const connectDB = require('./database/db');
const frontendRoutes = require('./routes/frontend.routes');
const adminRoutes = require('./routes/admin.routes');


// session middleware before flash
app.use(session({ secret: 'secret', resave: false, saveUninitialized: true }));

app.use(flash());

app.use(cookieParser());
// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(ejsLayouts);
app.set('view engine', 'ejs');
app.set('layout', 'layout');



// Express session
// app.use(session({
//   secret: 'yourSecretKey',
//   resave: false,
//   saveUninitialized: true,
// }));

// Connect flash
// app.use(flash());

// Global variables for flash messages
// app.use((req, res, next) => {
//   res.locals.success_msg = req.flash('success_msg');
//   res.locals.error_msg = req.flash('error_msg');
//   res.locals.error = req.flash('error');
//   next();
// });





// Sample route
app.use('/', frontendRoutes);

// below is the middle ware for admin layout
app.use((req, res, next) => {
    res.locals.layout='admin/layout';
    next();
})

app.use('/admin', adminRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

