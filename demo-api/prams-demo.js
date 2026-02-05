const express = require('express')
const app = express()

// 서버 셋팅 : 포트 넘버(번호) 1234로 셋팅
app.listen(1234)

/*
app.get('/products/:n', function(req, res){
    // : => 어? 나한테 URL로 매개변수를 전달해줄 건 가보다
    // products/__ 빈칸에 오는 값을 n이라는 변수에 담아줘 
   //console.log(req.params)
   //console.log(req.params.n)
   let number = req.params.n - 10
   let number = parseInt(req.params.n) - 10
      console.log(number) // 숫자 "숫자"

   res.json({
      num : number
   })
})
*/


/*
app.get('/:nickname', function(req, res){

   const param = req.params
   res.json({
      channel : req.params.nickname
   })
})
*/

app.get('/watch', function(req, res){
   // const q = req.query
   // console.log(q.v)
   // console.log(q.t)

   // JS객체(JSON)의 비구조화
   const {v, t} = req.query
   console.log(v)
   console.log(t)
   
   res.json({
      video : v,
      timeline : t
   })
})

