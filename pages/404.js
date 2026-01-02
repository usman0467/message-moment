import React from 'react'
import GeneralNotification from '@/components/GeneralNotifications'
import sessionExpiredImg from '@/assets/session-expired-img.svg'

const notFound = () => {
    return (
        <GeneralNotification
            img={sessionExpiredImg}
            bigHeading={`404`}
            heading={`The page you’re looking for doesn't exist`}
            message={`Don't panic, just click the big button below and return home.`}
            link={'/'}
            buttonText={'Return to Homepage'}
        />
    )
}

export default notFound