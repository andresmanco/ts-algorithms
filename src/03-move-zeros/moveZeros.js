/*
Given an array of integers, move all zeros (0) to the right of the array
1. Array: [4,8,2,0,1]
Expected Output: [4,8,2,1,0]

Part 1: Constrains
Is there always zeros? No
What should function return if no 0 -> same array 
Could be multiple zeros?

*/
// O(n)
const moveZeros = (arr)=>{
  let left = 0
  let right = 0
  while(right < arr.length){
    if(arr[right] === 0){
      right++
    }
    else{
      let trans = arr[left] 
      arr[left] = arr[right]
      arr[right] = trans
      left++
      right++
    }
  }
  return arr
}


const anotherMoveZeros = nums =>{
  const arr = []
  for (let n of nums) {
    if(n !== 0) arr.push(n)
  }
  for (let i = arr.length; i < nums.length; i++) {
    arr.push(0)    
  }
  return arr
}

console.log(moveZeros([0,8,2,0,1]));
console.log(anotherMoveZeros([0,8,2,0,1]));

module.exports = { 
  moveZeros
}