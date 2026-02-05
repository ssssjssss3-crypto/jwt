
// map 함수(메서드) vs foreach 차이
const arr = [1, 2, 3, 4, 5]



// 객체(또는 배열)에서 요소를 하나 꺼낸 다음 
// 매개변수를 그 요소로 전달하여 호출되는 콜백함수
const foreachArr = arr.forEach(function (a, b, c) {
  // 데이터 , 인덱스 ,객체 통째로   arr.forEach(function (value, index, array) {
  return a * 2 // forEach는 리턴을 하는 척만!
})

console.log(arr)


const mapArr = arr.map(function (a, b, c) {
  // 데이터, 키, 통째로   
  return a * 2 // map은 return함
})
console.log(arr)

console.log(`foreach로 return하면 ${foreachArr},
            map으로 return하면 ${mapArr}`)

