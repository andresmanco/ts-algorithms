// Make sure the array is sorted
// function gets an array on int, a target and needs to return the index of the searched element


// O(log n)
const binarySearch = (arr, target)=> {
  let left = 0
  let right = arr.length -1
  while(left <= right){
    let mid = left + Math.floor((right - left)/2)
    if(target === arr[mid]){
      return mid
    }
    else if(target > arr[mid]){
      left = mid + 1
    }
    else{
      right = mid - 1
    }
  }
  return -1
}

console.log(binarySearch([1,3,7,9,11,15], 9))

