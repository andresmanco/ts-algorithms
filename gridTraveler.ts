// Grid Traveler
// 1 step at the time
// can move right and down

interface GridTravelersType {
  m: number;
  n: number
}

interface MemoizedGridType extends GridTravelersType {
  memo?: Record<string,number>
}
// 1st case: Traveler brute force (no memoization)
// O(2**n)
const gridTravelers = ({n, m}: GridTravelersType ): number => {
  if(m === 1 || n===1) return 1
  
  return gridTravelers({n: n - 1, m}) + gridTravelers({n, m: m - 1})
}

// 2nd case: Traveler with mamoization
// O(n*m)
const memoizationGridTravelers = ({n, m, memo = {}}: MemoizedGridType ): number => {
  const key = `${n},${m}` 

  if(key in memo) return memo[key] as number

  if(m === 1 || n===1) return 1

  memo[key] = memoizationGridTravelers({n: n - 1, m, memo}) + memoizationGridTravelers({n, m: m - 1, memo})
  
  return memo[key]
}


// console.log(gridTravelers({m: 29, n: 11}))
console.log(memoizationGridTravelers({n: 29, m: 11}))