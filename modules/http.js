const http = require('http')
const port = process.env.PORT || 8080


const server = http.createServer((req, res) => {
  if (req.url === "/home"){
    res.writeHead(200, { "content-type": "text/html"});
    res.end("<h1>Bem Vindo a Home Page!</h1>")
  }

  if (req.url === "/users"){
    const users = [
      { name: "Dereck", age: 30 ,
        email: "dereck@gmail.com"
      },
      { name: "Isbeli", age: 25, 
        email: "isbeli@gmail.com" 
      },
    ];
    res.writeHead(200, { "content-type": "application/json"});
    res.end(JSON.stringify(users));
  }
})

server.listen(port, () => {
  console.log(`Server running on port ${port}`)
})