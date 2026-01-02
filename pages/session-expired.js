import React from 'react'
import sessionExpiredImg from '@/assets/session-expired-img.svg'
import GeneralNotification from '@/components/GeneralNotifications'

const sessionExpired = () => {
    return (
        <GeneralNotification
            img={sessionExpiredImg}
            heading={'The chat session you were invited to with this link is no longer available'}
            otherLink={'https:// messagemoment.com /5qjjc 37f9sn'}
            otherLinkPath={'/'}
            message={'Return to the homepage to generate a new chat session'}
            link={'/'}
            buttonText={'Return to Homepage'}
        />
    )
}

export default sessionExpired