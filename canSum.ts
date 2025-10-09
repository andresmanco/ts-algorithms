// Can you get the target, adding the other numbers?
// targetSum: 8
// numbers: [2,3,5]
// O(n**m) Brute force
const canSum = (targetSum: number, numbers: number[]): boolean => {
  if(targetSum < 0) return false
  if(targetSum === 0) return true

  for (const num of numbers) {
    if(canSum(targetSum - num, numbers)) return true
  }
  return false
}

// O(n*m)
const memoizedCanSum = (targetSum: number, numbers: number[], memo: Record<number, boolean> ={} ):boolean => {
  if(targetSum in memo) return memo[targetSum] ?? false
  if(targetSum < 0) return false
  if(targetSum === 0) return true

  for (const num of numbers) {
    let result = memoizedCanSum(targetSum - num, numbers, memo)
    if(result) {
      memo[targetSum] = true
      return true
    }
  }
  memo[targetSum] = false
  return false
}


// console.log(canSum(61, [2,3,4,6,8,10]))
// console.log(memoizedCanSum(61, [2,3,4,6,8,10,12,14,16,18]))
console.log(memoizedCanSum(8, [7,2,5]))
