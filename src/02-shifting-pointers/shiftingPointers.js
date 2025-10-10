/*
Given an array of integers, return the indexes of the two numbers that add up to a given target
Function: 2 parameters
1. Array: [2,7,11,15,18] SORTED ASC
2. Target: 9
Expected Output: [0,1]
*/

/*
Part 1: Constrains
Is there always a solution? No
What should function return if no solution -> []
Can a number add itself? -> No
*/

// O(n^2)
const twoSum = (arr, target) => {
  let left = 0
  let right = arr.length-1
  while(left < right){
    const sum = arr[left] + arr[right]
    if(sum === target) return [left, right]
    if(target < sum){
      right--
    }else{
      left++
    }
  }
  return []
}

console.log(twoSum([2,7,11,15,18], 25))