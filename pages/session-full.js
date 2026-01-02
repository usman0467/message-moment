import React from 'react'
import sessionFullImg from '@/assets/session-full-img.svg'
import GeneralNotification from '@/components/GeneralNotifications'

const SessionFull = () => {
    return (
        <GeneralNotification
            img={sessionFullImg}
            heading={'The chat session is full! There are currently 10/10 users joined'}
            message={'Unfortunately you are unable to enter the chat at this time.'}
            link={'/'}
            buttonText={'Return to Homepage'}
        />
    )
}

export default SessionFull