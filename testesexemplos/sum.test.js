import { expect, test } from 'vitest'
import { sum } from './sum.js'


test('1 + 2 é igual a 3', () => {
    expect(sum(1,2)).toBe(3)
})