import React from 'react'
import parse from 'html-react-parser'
import maintenanceImg from '@/assets/maintenanceImg.svg'
import GeneralNotification from '@/components/GeneralNotifications'

const Maintenance = () => {
    return (
        <GeneralNotification
            img={maintenanceImg}
            heading={parse(`We’ll be back soon! <br /> We’re under maintenance`)}
            message={parse(`Sorry for the inconvenience. We’re performing some maintenance at the moment. We'll be back up shortly! <br /><br /><br /> - The MessageMoment Team`)}
        />
    )
}

export default Maintenance