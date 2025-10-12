/*
Given an array of integers, return the indexes of the two numbers that add up to a given target
Función recibe 2 elementos
1. Array: [1,3,7,9,2]
INDEXES:   0,1,2,3,4 
2. Target: 11 
Expected Output: [3,4]
*/

/*
Part 1: Constrains
Is there always a solution? No
What should function return if no solution -> []
Can a number add itself? -> No
*/

// O(n^2)
const basicTwoSum = (arr, target) => {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i+1; j < arr.length; j++) {
      if(arr[i] + arr[j] === target){
        return [i,j]
      }
    }
  }
  return []
}

// [1,3,7,9,2]
const optimizedTwoSum = (arr, target) => {
  const map = new Map()
  for (let i = 0; i < arr.length; i++) { //2 -> 1
    const complement = target - arr[i] // 10 -> 8 -> 4 -> 2 -> 9
    // 2:0, 1:1,  
    map.set(complement, i) // guarda memoria -> {10: 0} -> {10: 0, 8: 1} -> {10: 0, 8: 1, 4: 2} ->...
    const mapProperty = map.get(arr[i])  // {10: 0, 8: 1, 4: 2, 2: 3, 9: 4}
    if(mapProperty >=0){ 
      return [mapProperty, i]
    }
  }
  return []
}

console.log(basicTwoSum([1,3,7,9,2], 11))
console.log(basicTwoSum([1, 2, 11], 3))

console.log(optimizedTwoSum([1, 2, 11], 3))
console.log(optimizedTwoSum([1,3,7,9,2], 11))

module.exports = {
  basicTwoSum,
  optimizedTwoSum
}