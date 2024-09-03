import { TextField } from '@mui/material'
import React from 'react'

const PhoneNumber = () => {
  return (
    <div className="flex flex-col w-full" >
          <p>شماره همراه خود را وارد کنید</p>
          <TextField
          fullWidth type="tel" label="شماره تلفن" placeholder="۰۹۳۸۸۸۵۱۹۶۸" />
        </div>
  )
}

export default PhoneNumber