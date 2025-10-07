// 1, 1, 2, 3, 5, 8, 13, 21, 34

// mi solucion
// O(n)
const myFib = (reps: number, arr: number[]= [1,1]): number=>{
    if(reps <= arr.length) {
        return arr[arr.length-1] as number
    }

    const last = arr[arr.length - 1] as number;
    const secondLast = arr[arr.length - 2] as number;
    const newNum: number = last + secondLast;
    arr.push(newNum);
    return myFib(reps, arr);
}

// O(n)
const commonFib = (n: number): number =>{
  const arr: number[] = [1, 1];

  for (let i: number = 2; i < n; i++) {
    const last = arr[arr.length - 1] as number;
    const secondLast = arr[arr.length - 2] as number;
    const result = last + secondLast;
    arr.push(result)
  }

  const result = arr[arr.length - 1] as number;
  return result
}

// Last to first
// O(2**N) 
const recursiveFib = (n: number): number=>{
  if(n <=2) return 1;
  return recursiveFib(n-1) + recursiveFib(n-2)
}

// Add obj inside recursive function
// Use de obj as cache to save info and don't repeat methods
// { 3: 2,  4: 3,  5: 5, ... }
// O(n)
// 1, 1, 2, 3, 5, 8, 13, 21, 34
const memoizedFib = (n:number, memo: Record<number,number> ={}): number =>{
  if(n in memo) return memo[n] as number
  if(n <= 2) return 1;
  memo[n] = memoizedFib(n - 1, memo) + memoizedFib(n - 2, memo)
  return memo[n]
}


// console.log('myFib', myFib(40))
// console.log('commonFib', commonFib(40))
// console.log('recursiveFib', recursiveFib(40))
// console.log('memoizedFib', memoizedFib(40));

