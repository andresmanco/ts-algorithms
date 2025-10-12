const {basicTwoSum, optimizedTwoSum} = require('./twoSum')

describe('Test twoSum fuction', () =>{
    const arr = [1, 2, 11]
    
    test('return values', () =>{
    let target = 7
    expect(basicTwoSum(arr, target)).toEqual([])
  })

  test('optimizedTwoSum should return [3,4]', ()=>{
    // const arr = [1,3,7,9,2]
    // const target = 9
    let target = 3
    expect(optimizedTwoSum(arr, target)).toEqual([0,1])
  })
})