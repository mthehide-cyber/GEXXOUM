const io = require('socket.io')(process.env.PORT || 3000, {
    cors: { origin: "*" }
});

let players = {};

io.on('connection', (socket) => {
    console.log('Player connected: ' + socket.id);

    // নতুন প্লেয়ার জয়েন করলে
    socket.on('newPlayer', (data) => {
        players[socket.id] = {
            x: 400,
            y: 300,
            skin: data.skin,
            id: socket.id
        };
        socket.broadcast.emit('playerJoined', players[socket.id]);
    });

    // মুভমেন্ট সিনক্রোনাইজেশন
    socket.on('playerMovement', (movementData) => {
        if (players[socket.id]) {
            players[socket.id].x = movementData.x;
            players[socket.id].y = movementData.y;
            socket.broadcast.emit('enemyMoved', players[socket.id]);
        }
    });

    socket.on('disconnect', () => {
        delete players[socket.id];
        io.emit('playerDisconnected', socket.id);
    });
});
