var express = require('express');

var app = express();

app.get('/',function(req,resp){
    resp.send('Hiiiii From API!');
});

app.get('/square/:n',function(req,resp){
    var n = Number(req.params.n);
    resp.send(`Square of ${n} is : ${n*n}`);
});

app.get('/addition/:a/:b',function(req,resp){

    var a = Number(req.params.a);
    var b = Number(req.params.b);
    var c = a+b;
    resp.send(`Add of ${a} and ${b} is ${c}`);
});

app.listen(3000, ()=>console.log("API Started listening..........."));