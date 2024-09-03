import React, { FC, ReactNode } from 'react'
import Button from '@mui/material/Button';
import { cn } from '@/lib/utils';

interface Props {
    background?:string;
    color?:string;
    fontWeight?:string;
    variant?:string;
    onClick?:() => void;
    children: ReactNode;
}

const DefaultButton:FC<Props> = ({background ='', color ='#FDFEFF', fontWeight='500', variant='contained', onClick, children}) => {
  return (
    <Button variant={variant} 
    sx={{
        background: background,
        color: color,
        fontWeight:fontWeight,
        height:'56px',
        borderRadius:'12px',
        width:'100%'
    }}
    onClick={onClick}
    fullWidth >{children}</Button>
  )
}

export default DefaultButton