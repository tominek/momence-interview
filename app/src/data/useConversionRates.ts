import { useQuery } from '@tanstack/react-query'
import { parseConversionResponse } from '../helpers'

export function useConversionRates() {
  return useQuery({
    queryKey: ['conversion-rates'],
    queryFn: () =>
      fetch('https://www.cnb.cz/en/financial-markets/foreign-exchange-market/central-bank-exchange-rate-fixing/central-bank-exchange-rate-fixing/daily.txt')
        .then(async res => parseConversionResponse(await res.text())),
    refetchOnWindowFocus: true,
  })
}
