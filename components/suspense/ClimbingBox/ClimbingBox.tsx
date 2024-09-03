import React from 'react'
import {ClimbingBoxLoader} from 'react-spinners'

const ClimbingBox = () => (

    <div className='flex justify-center items-center h-screen w-full' >
        <ClimbingBoxLoader
            color="#1B1464"
            loading
            size={33}
            speedMultiplier={0.8} />
    </div>

)

export default ClimbingBox