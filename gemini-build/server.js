// server.js
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const PORT = process.env.PORT || 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

let documentContent = ''; // In-memory storage for the document content

io.on('connection', (socket) => {
    console.log('A user connected');

    // Send the current document content to the newly connected user
    socket.emit('document-content', documentContent);

    socket.on('text-change', (newContent) => {
        documentContent = newContent; // Update the in-memory document
        // Broadcast the change to all other connected clients EXCEPT the sender
        socket.broadcast.emit('document-content', documentContent);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
