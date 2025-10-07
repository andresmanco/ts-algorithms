// Steps permutation
// Amount of steps to climb --> n
// Max steps at the time 2

interface StepsPermTypes {
  n: number,
  memo?: Record<number, number>
}

// Brute force O(2 ** N)
const stepsPerm = ({ n, memo= {} }: StepsPermTypes): number => {
  if(n === 1) return 1
  if(n === 2) return 2
  return stepsPerm({n: n-1, memo}) + stepsPerm({n: n-2, memo})
}

// Memoized way O(n)
const memoizedStepsPerm = ({ n, memo = {} }: StepsPermTypes): number => {
  if(n in memo) return memo[n] as number
  if(n === 1) return 1
  if(n === 2) return 2
  memo[n] = memoizedStepsPerm({n: n-1, memo}) + memoizedStepsPerm({n: n-2, memo})
  return memo[n]
}

// max steps at the time 3
// Memoized Way O(n)
const memoized3StepsPerm = ({ n, memo = {} }: StepsPermTypes): number => {
  console.log('memo--->', memo)
  if(n in memo) return memo[n] as number
  if(n === 1) return 1
  if(n === 2) return 2
  if(n === 3) return 4
  memo[n] = memoized3StepsPerm({n: n-1, memo}) + memoized3StepsPerm({n: n-2, memo}) + memoized3StepsPerm({n: n-3, memo})
  return memo[n]
}

console.log(memoized3StepsPerm({n: 30}))