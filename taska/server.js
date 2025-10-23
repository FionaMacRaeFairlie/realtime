const app = require('express')();
const http = require('http').Server(app);
const WebSocket = require('ws');
const ws = new WebSocket.Server({ port: 8080 });

// set initial value
let value = 0;

// WebSocket - accept incoming connection on port 8080
ws.on('connection', (webSocket) => {
  console.log("WebSocket connection open on server");
  // update value and send message at intervals
  const interval = setInterval(function(){ 
    value = value + 10;
    console.log("new value - " + value)
    webSocket.send("Value is " + value);   // immediately send value to socket
  }, 10000);
  webSocket.on("error", (err) => {
    console.log(err.stack);
    clearInterval(interval);
    webSocket.close();
  });
});

// set up Express to serve web page and polling endpoint on port 3000
app.get('/', function(req, res){
  res.sendFile(__dirname + '/index.html');
});

app.get('/value', function(req, res){     // send value as resonse to HTTP request
  console.log("polled");
  res.end("Value is " + value)
});

http.listen(3000, function(){
  console.log('listening on *:3000');
});






