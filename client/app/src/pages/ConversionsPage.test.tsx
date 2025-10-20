import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ConversionsPage from './ConversionsPage'
import { ConversionResponse } from '../types'

jest.mock('../data/useConversionRates', () => ({
  useConversionRates: jest.fn(),
}))

const { useConversionRates } = require('../data/useConversionRates') as {
  useConversionRates: jest.Mock
}

const sampleData: ConversionResponse = {
  timestamp: '2025-01-01',
  items: [
    { country: 'United States', currency: 'US Dollar', amount: 1, code: 'USD', rate: 25 },
  ],
}

describe('ConversionsPage', () => {
  afterEach(() => {
    jest.clearAllMocks()
  })

  test('renders form and table on success', () => {
    const refetch = jest.fn()
    useConversionRates.mockReturnValue({
      error: undefined,
      data: sampleData,
      refetch,
      isFetching: false,
    })

    render(<ConversionsPage />)

    expect(screen.getByText(/Convert CZK/i)).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /Country/i })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  test('shows error alert and Retry triggers refetch', () => {
    const refetch = jest.fn()
    useConversionRates.mockReturnValue({
      error: new Error('Network failed'),
      data: undefined,
      refetch,
      isFetching: false,
    })

    render(<ConversionsPage />)

    const alert = screen.getByRole('alert')
    expect(alert).toHaveTextContent('Network failed')

    const retry = screen.getByRole('button', { name: /Retry/i })
    expect(retry).toBeEnabled()

    userEvent.click(retry)
    expect(refetch).toHaveBeenCalled()
  })

  test('does not show alert while fetching', () => {
    useConversionRates.mockReturnValue({
      error: new Error('Oops'),
      data: undefined,
      refetch: jest.fn(),
      isFetching: true,
    })

    render(<ConversionsPage />)

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  test('propagates loading state to children', () => {
    useConversionRates.mockReturnValue({
      error: undefined,
      data: sampleData,
      refetch: jest.fn(),
      isFetching: true,
    })

    render(<ConversionsPage />)

    expect(screen.getByText(/Loading rates…/i)).toBeInTheDocument()
    expect(screen.getByText(/Loading conversions…/i)).toBeInTheDocument()
  })
})
