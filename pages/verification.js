import React from 'react'
import GeneralNotification from '@/components/GeneralNotifications'
import verificationImg from '@/assets/verificationImg.svg'

const verification = () => {
    return (
        <GeneralNotification
            img={verificationImg}
            heading={'Checking if the site connection is secure'}
            captcha={true}
        />
    )
}

export default verification