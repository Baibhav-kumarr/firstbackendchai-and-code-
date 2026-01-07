require('dotenv').config();//dotenv jo dependency install kari hai waha se ek object bana liya
const express = require('express');//expresss jo dependency install kari hai waha se ek object
//bana liya express
const app = express();//→ This line creates an Express application (server) where we write routes and backend logic.
//From this line onward, app represents your server.app is the Express server that handles incoming client requests.
// express() creates an Express application
// This application:
// listens for requests
// handles routes
// sends responses
// So in practice:
// app.get(...)
// app.post(...)
// app.listen(...)

const port = process.env.PORT || 4000;//→ This line sets the port number for the server to listen on. It first checks if there's a PORT environment variable defined (which is useful for deployment platforms like Heroku that assign dynamic ports). If not, it defaults to port 3000 for local development.
app.get('/', (req, res) => {
  res.send('Hello World! This is my first deployment app.');
});
app.get('/about', (req, res) => {
  res.send('<h1>This is the about page of my first deployment app.</h1>');
});
app.get('/youtube', (req, res) => {
  res.redirect('https://www.youtube.com/');
})
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});