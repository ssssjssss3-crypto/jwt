const express = require('express')
const app = express()

//API 테스트
// GET(API method) + "/"
app.get('/', function(req, res){
    res.send('Hello World')
})

// API : GET + "http://localhost:1234/test"
// "TEST SUCCESS"
app.get('/test', function(req, res){
    res.send('Test')
})

// API : GET + "http://localhost:1234/test/1"
// "One!!"
app.get('/test/1', function(req, res){
    res.send('One!!')
})


app.listen(1234)



