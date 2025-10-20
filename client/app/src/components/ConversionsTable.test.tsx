import React from 'react'
import { render, screen } from '@testing-library/react'
import ConversionsTable from './ConversionsTable'
import { ConversionItem } from '../types'

const sampleItems: ConversionItem[] = [
  { country: 'United States', currency: 'US Dollar', amount: 1, code: 'USD', rate: 22.0 },
  { country: 'Eurozone', currency: 'Euro', amount: 10, code: 'EUR', rate: 24.5 },
]

describe('ConversionsTable', () => {
  test('shows loading state', () => {
    render(<ConversionsTable loading={true} items={undefined} />)

    const status = screen.getByRole('status')
    expect(status).toBeInTheDocument()
    expect(screen.getByText(/Loading conversions…/i)).toBeInTheDocument()
  })

  test('shows empty state when no items', () => {
    const { rerender } = render(<ConversionsTable loading={false} items={undefined} />)
    expect(screen.getByText(/No conversions to display\./i)).toBeInTheDocument()

    rerender(<ConversionsTable loading={false} items={[]} />)
    expect(screen.getByText(/No conversions to display\./i)).toBeInTheDocument()
  })

  test('renders rows for provided items', () => {
    render(<ConversionsTable loading={false} items={sampleItems} />)

    // Table headers
    expect(screen.getByRole('columnheader', { name: /Country/i })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /Currency/i })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /Amount/i })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /Code/i })).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /Rate/i })).toBeInTheDocument()

    // Rows content
    expect(screen.getByText('United States')).toBeInTheDocument()
    expect(screen.getByText('US Dollar')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('USD')).toBeInTheDocument()
    expect(screen.getByText('22')).toBeInTheDocument()

    expect(screen.getByText('Eurozone')).toBeInTheDocument()
    expect(screen.getByText('Euro')).toBeInTheDocument()
    expect(screen.getByText('EUR')).toBeInTheDocument()
    // 24.5 may be rendered as "24.5" (string), ensure it's there
    expect(screen.getByText('24.5')).toBeInTheDocument()
  })
})
