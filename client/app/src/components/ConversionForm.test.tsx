import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ConversionForm from './ConversionForm'
import { ConversionResponse } from '../types'

const dataSample: ConversionResponse = {
  timestamp: '2025-01-01',
  items: [
    { country: 'United States', currency: 'US Dollar', amount: 1, code: 'USD', rate: 25 },
    { country: 'Eurozone', currency: 'Euro', amount: 10, code: 'EUR', rate: 24.5 },
    { country: 'Japan', currency: 'Yen', amount: 100, code: 'JPY', rate: 16 },
  ],
}

describe('ConversionForm', () => {
  test('shows loading state', () => {
    render(<ConversionForm loading data={undefined} />)

    const status = screen.getByRole('status')
    expect(status).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByText(/Loading rates…/i)).toBeInTheDocument()
  })

  test('shows empty state when no data', () => {
    render(<ConversionForm loading={false} data={undefined} />)
    expect(screen.getByText(/No rates available\./i)).toBeInTheDocument()
  })

  test('shows empty state when items array is empty', () => {
    render(<ConversionForm loading={false} data={{ items: [] }} />)
    expect(screen.getByText(/No rates available\./i)).toBeInTheDocument()
  })

  test('auto-selects first currency and converts correctly', () => {
    render(<ConversionForm loading={false} data={dataSample} />)

    // Header and timestamp
    expect(screen.getByText(/Convert CZK/i)).toBeInTheDocument()
    expect(screen.getByText(/Rates as of 2025-01-01/i)).toBeInTheDocument()

    const input = screen.getByLabelText(/Amount \(CZK\)/i) as HTMLInputElement
    const select = screen.getByLabelText(/To currency/i) as HTMLSelectElement

    // Default selected value is the first currency (USD)
    expect(select.value).toBe('USD')

    // Type amount and verify conversion: (1000 * amount) / rate
    userEvent.clear(input)
    userEvent.type(input, '1000')

    // USD: amount=1, rate=25 => 40.00
    expect(screen.getByText('40.00')).toBeInTheDocument()
    // Code tag shows selected code
    expect(screen.getByText('USD')).toBeInTheDocument()

    // Change currency to EUR: amount=10, rate=24.5 => 40.8163… -> formatted to at least 2 decimals (40.82)
    userEvent.selectOptions(select, 'EUR')
    expect(select.value).toBe('EUR')
    expect(screen.getByText(/408.16/)).toBeInTheDocument()
    expect(screen.getByText('EUR')).toBeInTheDocument()

    // Change to JPY: amount=100, rate=16 => (1000 * 100) / 16 = 6250 => 6,250.00 (locale-dependent)
    userEvent.selectOptions(select, 'JPY')
    expect(select.value).toBe('JPY')
    // Just verify the numeric part appears somewhere respecting locale grouping
    expect(screen.getByText((content) => /6\s?[, ]?250\.00/.test(content))).toBeInTheDocument()
  })

  test('shows dash when selected rate is 0 (division by zero guard)', () => {
    const dataWithZero: ConversionResponse = {
      items: [
        { country: 'Testland', currency: 'Test', amount: 1, code: 'TST', rate: 0 },
      ],
    }

    render(<ConversionForm loading={false} data={dataWithZero} />)

    const input = screen.getByLabelText(/Amount \(CZK\)/i)
    userEvent.clear(input)
    userEvent.type(input, '123')

    // Guard makes converted undefined when rate is 0, so formatted should be '—'
    expect(screen.getByText('—')).toBeInTheDocument()
  })
})
