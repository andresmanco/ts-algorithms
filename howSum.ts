// howSum(8, [2,3,5]) => [2,2,2,2], [3,5]

const howSum = (targetSum: number, numbers: number[]): number[] | null => {
  if(targetSum === 0) return []
  if(targetSum < 0) return null

  for (const n of numbers) {
    let result = howSum(targetSum - n, numbers)
    if(result){
      result.push(n)
      return result
    }
  }
  return null
}

const memoizationHowSum = (targetSum: number, numbers: number[], memo: Record<number,number[] | null> = {}): number[] | null => {
  
  if(targetSum in memo) return memo[targetSum] ?? []
  if(targetSum === 0) return []
  if(targetSum < 0) return null
  
  for (const n of numbers) {
    let result = memoizationHowSum(targetSum - n, numbers, memo)
    if(result){
      memo[targetSum] = [...result, n]
      return memo[targetSum]
    }
  }
  memo[targetSum] = null;
  return null
}

console.log(memoizationHowSum(8, [7, 6, 5, 4, 3]))