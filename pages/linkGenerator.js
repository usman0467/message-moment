import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown } from '@fortawesome/free-solid-svg-icons'
import copyIcon from '@/assets/copyIcon.svg'
import qrCodeIcon from '@/assets/qrCode.svg'
import secureChatIcon from '@/assets/secureChatIcon.svg'
import standardChatIcon from '@/assets/standardChatIcon.svg'

const LinkGenerator = () => {
    const [chatType, setChatType] = useState('standard')
    const [authorized, setAuthorized] = useState(false)
    const [chatLink, setChatLink] = useState('messagemoment.com/sdg3f45f4c')

    const copyLink = () => {
        navigator.clipboard.writeText(chatLink)
    }

    const showChatTypes = () => {
        document.getElementById('chat-type').classList.toggle('hidden')
    }

    return (
        <main className='flex flex-col items-center justify-between m-auto text-center text-white chat-component'>
            <div className='py-7 bg-[#494AF8] w-[100%]'>
                <p className='p3-paragraph w-[90%] md:w-[80%] m-auto'>Click the button below to receive your random link that you can share with your friends any way you like!
                </p>
            </div>
            <div className="flex flex-col items-center justify-between gap-0 md:gap-3 bg-[#4344E5] py-[35px] px-[30px] w-[100%]">
                <div className="flex flex-row items-center justify-between gap-0 md:gap-2 w-[100%] md:w-[90%]">
                    <div className='grow flex flex-row items-center justify-between gap-0 bg-white dark-text md:rounded-md w-[100%]'>
                        <div className="flex flex-row items-center justify-between gap-2 px-5 border-r border-r-slate-200 h-[50px] relative">
                            <Image alt='image' src={chatType === 'secure' ? secureChatIcon : standardChatIcon}></Image>
                            <p className='p3-paragraph hidden md:block'>{chatType === 'secure' ? 'Secure' : 'Standard'}</p>
                            <FontAwesomeIcon icon={faChevronDown} size='xs' onClick={showChatTypes} />
                            <div id='chat-type' className="hidden flex-col items-start justify-between gap-2 bg-white rounded-sm absolute w-[100%] left-0 top-[45px] px-5 border">
                                <div className="flex flex-row items-center justify-between gap-2" onClick={e => setChatType('secure')}>
                                    <Image alt='image' src={secureChatIcon}></Image>
                                    <p className='p3-paragraph '>Secure</p>
                                </div>
                                <div className="flex flex-row items-center justify-between gap-2" onClick={e => setChatType('standard')}>
                                    <Image alt='image' src={standardChatIcon}></Image>
                                    <p className='p3-paragraph '>Standard</p>
                                </div>
                            </div>
                        </div>
                        <Link href={'/'} className="generate-link font-bold dark-text bg-white grow text-left px-[20px] overflow-scroll no-scrollbar">{chatLink}</Link>
                        <button className='md:hidden col-span-1 flex items-center justify-center rounded-md bg-white h-[50px] w-[50px]'>
                            <Image alt='image' src={qrCodeIcon}></Image>
                        </button>
                        <button className='md:hidden col-span-1 flex items-center justify-center rounded-md bg-white h-[50px] w-[50px]'>
                            <Image alt='image' src={copyIcon} onClick={copyLink}></Image>
                        </button>
                    </div>
                    <button className='col-span-1 hidden md:flex items-center justify-center rounded-md bg-white h-[50px] w-[50px]'>
                        <Image alt='image' src={qrCodeIcon}></Image>
                    </button>
                    <button className='col-span-1 hidden md:flex items-center justify-center rounded-md bg-white h-[50px] w-[50px]'>
                        <Image alt='image' src={copyIcon} onClick={copyLink}></Image>
                    </button>
                </div>
                <div className="flex flex-col md:flex-row items-center justify-between gap-5 md:h-[65px] w-[100%] md:w-[90%]">
                    <p className="w-[100%] md:w-[auto] p2-paragraph bg-white dark-text md:h-[100%] flex items-center h-[105px] justify-center px-[20px]">Div for captcha</p>
                    <button className={`w-[100%] md:w-[auto] generate-link h-[50px] font-bold rounded-lg md:h-[100%] bg-white grow ${authorized ? 'dark-text' : 'text-[#CCCCCC]'}`} disabled={!authorized}>Generate Link</button>
                </div>
                <p className="n1-note pt-[25px]">
                    By starting this chat session, you agree to our <Link href={'/terms-of-use'} className='underline underline-offset-[3px]'>Terms of Use</Link> and <Link href={'/privacy-policy'} className='underline underline-offset-[3px]'>Privacy Policy</Link> , and that you and everybody you share the chat link with is above 16 years of age.
                </p>
            </div>
        </main >
    )
}

export default LinkGenerator