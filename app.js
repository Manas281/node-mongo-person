const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const personRoutes = require('./routes/personRoutes');

const app = express();

// MongoDB connection (FIXED)
mongoose.connect('mongodb://127.0.0.1:27017/personDB')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

// Middleware
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static('public'));


// Routes
app.use('/person', personRoutes);

// Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}/person`);
});
