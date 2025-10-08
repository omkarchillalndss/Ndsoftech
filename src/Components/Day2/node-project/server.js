// const http = require('http');

// const PORT = 3000;

// const server = http.createServer((req, res) => {
//     res.end('Hello World');
// });

// server.listen(PORT, () => {
//     console.log(`Listening on port ${PORT}`);
// });

// server.js

const express = require('express');
const app = express();
const PORT = 3000;

// Serve static files from root
app.use(express.static(path.join(__dirname)))

const usersRoute = require('./routes/users');

app.use('/users', usersRoute);

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
});