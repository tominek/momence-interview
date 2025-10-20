import { useQuery } from '@tanstack/react-query'
import { parseConversionResponse } from '../helpers'

const API_URL =
  process.env.REACT_APP_CONVERSION_API_URL

export function useConversionRates() {
  return useQuery({
    queryKey: ['conversion-rates'],
    queryFn: () =>
      fetch(`${API_URL}/conversion-rates`, {
        headers: {
          'Content-Type': 'text/plain',
        },
      }).then(async (res) => parseConversionResponse(await res.text())),
    refetchOnWindowFocus: true,
  })
}
