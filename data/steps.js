import arrowImg from '@/assets/arrow.svg'
import shareLinkImg from '@/assets/shareLink.svg'
import setExpiryImg from '@/assets/setExpiry.svg'
import endSessionImg from '@/assets/endSession.svg'

const steps = [
    {
        id: 1,
        name: 'Step 1',
        heading: 'Get Started',
        paragrapgh: 'Start a chat session by clicking the "Open Chat" button on our site and receive a link. Optionally, make the chat secure by generating a token password.',
        img: arrowImg,
    },
    {
        id: 2,
        name: 'Step 2',
        heading: 'Share Link',
        paragrapgh: 'Share the link with others by simply clicking the Copy URL button or scanning the QR code and sending via your favorite method.',
        img: shareLinkImg,
    },
    {
        id: 3,
        name: 'Step 3',
        heading: 'Set Expiry',
        paragrapgh: 'When the link is accessed, the chat facility will appear and users can enter their handle to start chatting. The chat messages will start to automatically disappear as specified by the expiry time limit.',
        img: setExpiryImg,
    },
    {
        id: 4,
        name: 'Step 4',
        heading: 'End Session',
        paragrapgh: 'The chat session is permanently terminated when every user has left by clicking the Disconnect button or simply closing their browser.',
        img: endSessionImg,
    },
]

export default steps