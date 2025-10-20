import { parseConversionResponse } from './index'

describe('parseConversionResponse', () => {
  test('parses timestamp and items from a valid CNB-like response', () => {
    const text = [
      '2025-01-02',
      'Country|Currency|Amount|Code|Rate',
      'United States|US Dollar|1|USD|22.5',
      'Eurozone|Euro|10|EUR|24.45',
      '',
    ].join('\n')

    const result = parseConversionResponse(text)

    expect(result.timestamp).toBe('2025-01-02')
    expect(Array.isArray(result.items)).toBe(true)
    expect(result.items).toHaveLength(2)

    const [usd, eur] = result.items

    expect(usd).toEqual({
      country: 'United States',
      currency: 'US Dollar',
      amount: 1,
      code: 'USD',
      rate: 22.5,
    })

    expect(eur).toEqual({
      country: 'Eurozone',
      currency: 'Euro',
      amount: 10,
      code: 'EUR',
      rate: 24.45,
    })

    // Ensure numeric types
    expect(typeof usd.amount).toBe('number')
    expect(typeof usd.rate).toBe('number')
  })

  test('skips header and empty lines; ignores malformed rows and logs an error', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {})

    const text = [
      '2025-01-03',
      'Country|Currency|Amount|Code|Rate',
      'Invalid line without delimiters', // malformed
      'Japan|Yen|100|JPY|16',
      '', // empty line
      'Extra|Fields|Too|Many|Values|Here|Oops', // malformed (6 fields)
    ].join('\n')

    const result = parseConversionResponse(text)

    expect(result.timestamp).toBe('2025-01-03')
    // Only the valid Japan row should be parsed
    expect(result.items).toEqual([
      { country: 'Japan', currency: 'Yen', amount: 100, code: 'JPY', rate: 16 },
    ])

    // Two malformed lines should trigger console.error
    expect(spy).toHaveBeenCalledTimes(2)

    spy.mockRestore()
  })

  test('returns empty items when only timestamp and header are present', () => {
    const text = ['2025-01-04', 'Country|Currency|Amount|Code|Rate', ''].join('\n')
    const result = parseConversionResponse(text)

    expect(result.timestamp).toBe('2025-01-04')
    expect(result.items).toEqual([])
  })
})
