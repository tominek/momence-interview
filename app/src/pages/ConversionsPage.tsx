import ConversionsTable from '../components/ConversionsTable'
import React from 'react'
import ConversionForm from '../components/ConversionForm'
import { useConversionRates } from '../data/useConversionRates'

export default function ConversionsPage () {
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
