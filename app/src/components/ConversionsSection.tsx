import ConversionsTable from './ConversionsTable'
import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { parseConversionResponse } from '../helpers'
import ConversionForm from './ConversionForm'

export default function ConversionsSection () {
  const { isPending, error, data } = useQuery({
    queryKey: ['conversion-rates'],
    queryFn: () =>
      fetch('https://www.cnb.cz/en/financial-markets/foreign-exchange-market/central-bank-exchange-rate-fixing/central-bank-exchange-rate-fixing/daily.txt')
        .then(async res => parseConversionResponse(await res.text())), // Zpracovat do objektové podoby a ošetřit errory
    refetchOnWindowFocus: true,
  })

  return (
    <div>
      <ConversionForm data={data} loading={isPending}/>
      {error
        ? <div>{error.message}</div>
        : <ConversionsTable items={data?.items} loading={isPending}/>}
    </div>
)
}
