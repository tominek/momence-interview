import ConversionsTable from './ConversionsTable'
import React from 'react'
import ConversionForm from './ConversionForm'
import { useConversionRates } from '../data/useConversionRates'

export default function ConversionsSection () {
  const { isPending, error, data } = useConversionRates()

  return (
    <div>
      <ConversionForm data={data} loading={isPending}/>
      {error
        ? <div>{error.message}</div>
        : <ConversionsTable items={data?.items} loading={isPending}/>}
    </div>
)
}
