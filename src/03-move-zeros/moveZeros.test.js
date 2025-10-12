const mz = require('./moveZeros')

describe('test moveZeros function', ()=>{
  test('fuction result', ()=>{
    const arr = [0,8,2,0,1]
    expect(mz.moveZeros(arr)).toEqual([8,2,1,0,0])
  })

  test('return same array if not 0 found', ()=>{
    const arr = [5,8,2,1]
    expect(mz.moveZeros(arr)).toEqual(arr)
  })

  test('return when all elements are 0', ()=>{
    const arr = [0,0,0,0,0,0,0,0]
    expect(mz.moveZeros(arr)).toEqual(arr)
  })
})
