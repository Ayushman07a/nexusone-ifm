require('dotenv').config();

const http = require('http');

const app = require('./src/app');

const { Server } = require('socket.io');

const server = http.createServer(app);

const io = new Server(server, {

    cors: {
        origin: '*'
    }

});

global.io = io;

io.on('connection', (socket) => {

    console.log('User connected:', socket.id);

    socket.on('disconnect', () => {

        console.log('User disconnected:', socket.id);

    });

});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});