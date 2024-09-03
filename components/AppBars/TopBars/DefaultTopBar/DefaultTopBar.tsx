'use client'
import React from 'react'
import { useRouter } from 'next/navigation'
import { HomeSvg } from '@/components/svg';
import { usePathname } from 'next/navigation';


const DefaultTopBar = () => {

    const pathname = usePathname();

  return (
   ['onboarding','authentication'].includes(pathname) ? 
   <div className='sticky flex justify-between items-center top-0 w-full  h-[92px] bg-gray-400' >
        <div></div>
        <div>احراز هویت</div>
        <HomeSvg />
    </div> 
    : null
  )
}

export default DefaultTopBar