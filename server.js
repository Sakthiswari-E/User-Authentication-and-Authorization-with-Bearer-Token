// const express = require('express');
// const dotenv = require('dotenv');
// const cors = require('cors');
// const bodyParser = require('body-parser');
// const connectDB = require('./config/db');
// const userRoutes = require("./routes/user");


// dotenv.config();
// const app = express();

// // Connect Database
// connectDB();

// // Middlewares
// app.use(cors());
// app.use(bodyParser.json());

// // Routes
// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/user', require('./routes/user'));

// // Base route
// app.get('/', (req, res) => res.send({ message: 'Auth API running' }));
// app.use("/api/user", userRoutes);
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server started on port ${PORT}`));


// const express = require('express');
// const dotenv = require('dotenv');
// const cors = require('cors');
// const bodyParser = require('body-parser');
// const connectDB = require('./config/db');

// dotenv.config();
// const app = express();

// // Connect Database
// connectDB();

// // Middlewares
// app.use(cors());
// app.use(bodyParser.json());

// // Routes
// app.use('/api/auth', require('./routes/auth'));  // login/register
// app.use("/api/user", require('./routes/user'));  // user-related routes

// // Base route
// app.get('/', (req, res) => res.send({ message: 'Auth API running' }));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server started on port ${PORT}`));








const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');

dotenv.config();
const app = express();


app.use(cors());
app.use(bodyParser.json());


connectDB();


app.use('/api/auth', require('./routes/auth'));
app.use('/api/user', require('./routes/user'));

app.get('/', (req, res) => res.send({ message: 'Auth API running' }));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
