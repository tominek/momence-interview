import React from 'react'
import styled, { keyframes } from 'styled-components'

// Shared loading spinner used across the app to keep visuals consistent
// Usage: <Spinner size={18} />

type SpinnerProps = {
  size?: number
  thickness?: number
  color?: string
  trackColor?: string
  className?: string
}

const spin = keyframes`
  to { transform: rotate(360deg); }
`

const StyledSpinner = styled.div`
  width: var(--spinner-size, 18px);
  height: var(--spinner-size, 18px);
  border: var(--spinner-thickness, 2px) solid var(--spinner-track, #d1d5db);
  border-top-color: var(--spinner-color, #3b82f6);
  border-radius: 50%;
  animation: ${spin} 800ms linear infinite;
`

export function Spinner ({
  size = 18,
  thickness = 2,
  color = '#3b82f6',
  trackColor = '#d1d5db',
  className,
}: SpinnerProps) {
  const style = {
    ['--spinner-size' as any]: `${size}px`,
    ['--spinner-thickness' as any]: `${thickness}px`,
    ['--spinner-color' as any]: color,
    ['--spinner-track' as any]: trackColor,
  }
  return <StyledSpinner className={className} style={style}/>
}

export default Spinner
