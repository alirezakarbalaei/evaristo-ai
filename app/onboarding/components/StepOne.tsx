import { TruckGpsSvg } from '@/components/svg'
import Typography from '@/components/Typography'
import React, { useEffect } from 'react'

const StepOne = () => {

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log('Latitude:', latitude, 'Longitude:', longitude);
          // You can use latitude and longitude here for further logic
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    } else {
      console.error('Geolocation is not supported by this browser.');
    }
  }, []);


  return (
    <div className='flex flex-col items-center' >
         <TruckGpsSvg />
      <div className='flex flex-col items-center mt-[85.28px]' >
        <Typography size='s22ToS14' className='font-[700]' >
        متن سمپل برای صفحه آنبردینگ
        </Typography>
        <Typography size='s18ToS14' className='text-typography-secondary font-[300] leading-[24.18px] text-center mt-[16px] mb-[32px]' isBold={false} >
        متن سمپل برای صفحه آنبردینگ متن سمپل برای صفحه آنبردینگ
        </Typography>
      </div>
    </div>
  )
}

export default StepOne