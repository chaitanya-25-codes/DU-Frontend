import React from 'react'
type CardProps = {
  children: React.ReactNode;
}
const Card = ({children}:CardProps) => {
  return (
    <div className='relative bg-card/50 border rounded-2xl p-6 shadow-soft'>
      {children}
    </div>
  )
}

export default Card
