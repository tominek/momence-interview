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

const StyledSpinner = styled.div<{
  $size: number;
  $thickness: number;
  $color: string;
  $trackColor: string;
}>`
  width: ${({ $size }) => `${$size}px`} ;
  height: ${({ $size }) => `${$size}px`} ;
  border: ${({ $thickness, $trackColor }) => `${$thickness}px solid ${$trackColor}`} ;
  border-top-color: ${({ $color }) => $color} ;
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
  return (
    <StyledSpinner
      className={className}
      $size={size}
      $thickness={thickness}
      $color={color}
      $trackColor={trackColor}
    />
  )
}

export default Spinner
