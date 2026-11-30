
const { createServer } = require("http");
const { Server } = require("socket.io");

const httpServer = createServer();

const io = new Server(httpServer, {
    cors: {
        origin: "http://localhost:5173",
    },
});

let crudData = [];

io.on("connection", (socket) => {

    console.log("User connected:", socket.id);


    socket.emit("crudData", crudData);

    
    socket.on("data", (data) => {
        crudData.push(data);

        io.emit("crudData", crudData);
    });

    
    socket.on("editData", (response) => {

        let currentIndex = crudData.findIndex(
            (data) => data.id === response.id
        );

        if (currentIndex !== -1) {
            crudData[currentIndex] = {
                ...crudData[currentIndex],
                ...response
            };
        }

        io.emit("crudData", crudData);
    });

    
    socket.on("deleteData", (id) => {

        let currentIndex = crudData.findIndex(
            (data) => data.id === id
        );

        if (currentIndex !== -1) {
            crudData.splice(currentIndex, 1);
        }

        io.emit("crudData", crudData);

    });

});

httpServer.listen(3000, () => {
    console.log("Server is running!");
});