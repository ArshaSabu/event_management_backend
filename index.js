// 1 import json server
const JSONServer = require(`json-server`)

//2. create server for running json file
const server = JSONServer.create()

//3. create middleware
const middleware = JSONServer.defaults()

//6. import db.json file
const router = JSONServer.router("db.json")

//4. define port to run the server. OR is used change the port number to available port if 3000 port no is already in use
const PORT = 3000 || process.env.PORT

//5. use middleware
server.use(middleware)

// 7. use router
server.use(router)

//8. tell server to listen for client request
server.listen(PORT,()=> {
    console.log(`Event management started at PORT number ${PORT}`);
    
})