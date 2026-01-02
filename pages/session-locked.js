import React from 'react'
import GeneralNotification from '@/components/GeneralNotifications'
import lockImg from '@/assets/lock.svg'

const SessionLocked = () => {
    return (
        <>
            <GeneralNotification
                img={lockImg}
                heading={`The chat session is locked`}
                message={`Unfortunately you are unable to enter the chat at this time.`}
                link={'/'}
                buttonText={'Return to Homepage'}
            />
        </>
    )
}

export default SessionLocked