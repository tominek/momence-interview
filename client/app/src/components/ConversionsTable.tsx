import styled from 'styled-components'
import { ConversionItem } from '../types'
import Spinner from './Spinner'

type ConversionListItemProps = {
  item: ConversionItem
}

function ConversionsRow ({ item }: ConversionListItemProps) {
  return (
    <Tr>
      <Td>{item.country}</Td>
      <Td>{item.currency}</Td>
      <Td>{item.amount}</Td>
      <Td>{item.code}</Td>
      <Td>{item.rate}</Td>
    </Tr>
  )
}

type ConversionListProps = {
  items?: ConversionItem[]
  loading: boolean
}

export default function ConversionsTable ({ items, loading }: ConversionListProps) {
  const hasItems = Array.isArray(items) && items.length > 0

  return (
    <TableWrapper>
      <StyledTable>
        <Thead>
          <tr>
            <Th scope="col">Country</Th>
            <Th scope="col">Currency</Th>
            <Th scope="col">Amount</Th>
            <Th scope="col">Code</Th>
            <Th scope="col">Rate</Th>
          </tr>
        </Thead>
        <tbody>
        {loading && !hasItems ? (
          <tr>
            <EmptyTd colSpan={5}>
              <InlineState role="status" aria-live="polite" aria-busy="true">
                <Spinner/>
                <span>Loading conversions…</span>
              </InlineState>
            </EmptyTd>
          </tr>
        ) : hasItems ? (
          items!.map((item: ConversionItem, index: number) => (
            <ConversionsRow key={index} item={item}/>
          ))
        ) : (
          <tr>
            <EmptyTd colSpan={5}>
              <span>No conversions to display.</span>
            </EmptyTd>
          </tr>
        )}
        </tbody>
      </StyledTable>
    </TableWrapper>
  )
}


const TableWrapper = styled.div`
    width: 100%;
    overflow-x: auto;
`

const StyledTable = styled.table`
    width: 100%;
    border-collapse: collapse;
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06);
`

const Thead = styled.thead`
    background: #f6f7f9;
`

const Th = styled.th`
    text-align: left;
    padding: 12px 16px;
    font-weight: 600;
    font-size: 0.9rem;
    color: #374151;
    border-bottom: 1px solid #e5e7eb;
`

const Tr = styled.tr`
    &:nth-child(even) {
        background: #fafafa;
    }
`

const Td = styled.td`
    padding: 12px 16px;
    font-size: 0.92rem;
    color: #111827;
    border-bottom: 1px solid #f0f2f5;
`

const EmptyTd = styled.td`
    padding: 24px 16px;
    text-align: center;
    color: #6b7280;
`

const InlineState = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
`

