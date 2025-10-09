// How big gets the fractal 
// O(n)
function fractals( n:number ): number{
  if(n === 1) return 1

  return fractals((n - 1)) + (n - 1) * 4
}

console.log(fractals(3))