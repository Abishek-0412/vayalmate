import { describe, expect, it } from 'vitest'
import { findProduct } from '@/data/products'
import { enquiryReducer, enquiryTotal, writeEnquiry } from './enquiry'

describe('enquiryReducer', () => {
  it('adds to a line that is already there', () => {
    const one = enquiryReducer([], { type: 'add', slug: 'maize-seed', quantity: 2 })
    expect(enquiryReducer(one, { type: 'add', slug: 'maize-seed', quantity: 1 })).toEqual([{ slug: 'maize-seed', quantity: 3 }])
  })
  it('never drops below one, and removes on request', () => {
    const lines = [{ slug: 'maize-seed', quantity: 2 }]
    expect(enquiryReducer(lines, { type: 'set', slug: 'maize-seed', quantity: 0 })[0].quantity).toBe(1)
    expect(enquiryReducer(lines, { type: 'remove', slug: 'maize-seed' })).toEqual([])
  })
})

it('writes a message with a total', () => {
  const lines = [{ slug: 'maize-seed', quantity: 2, product: findProduct('maize-seed')! }]
  expect(enquiryTotal(lines)).toBe(2960)
  expect(writeEnquiry(lines, { name: 'Asha', phone: '1', town: 'Erode' })).toContain('2 x Maize seed (4 kg bag): ₹2,960')
})
