const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static(__dirname + '/public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

let onlineUsers = 0;

io.on('connection', (socket) => {
    // ইউজার যুক্ত হলে সংখ্যা বাড়ানো
    onlineUsers++;
    io.emit('updateUserCount', onlineUsers);

    // মেসেজ আদান-প্রদান
    socket.on('message', (data) => {
        io.emit('message', data); 
    });

    // টাইপিং স্ট্যাটাস অন্যদের জানানো
    socket.on('typing', (username) => {
        socket.broadcast.emit('typing', username);
    });

    // ইউজার চলে গেলে সংখ্যা কমানো
    socket.on('disconnect', () => {
        onlineUsers--;
        io.emit('updateUserCount', onlineUsers);
    });
});

const PORT = 3000;
http.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});