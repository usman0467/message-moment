import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import logo from '@/assets/logo.svg'
import footerIcon from '@/assets/footer-icon.svg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronUp } from '@fortawesome/free-solid-svg-icons'
import { faFacebook, faXTwitter, faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons'

const Footer = () => {
    const handleScroll = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <footer className='gradient-bg flex py-10 flex-col w-[100vw] items-center justify-between gap-[30px] md:gap-[50px] relative'>
            <Image src={logo} alt='image'></Image>
            <div className="flex flex-col md:flex-row items-center justify-between gap-[11px] md:gap-[30px]">
                <Link className="p3-paragraph" href='/about'>About</Link>
                <Link className="p3-paragraph" href='/faqs'>Help & Support</Link>
                <Link className="p3-paragraph" href='/privacy-policy'>Privacy Policy</Link>
                <Link className="p3-paragraph" href='/terms-of-use'>Terms of Use</Link>
            </div>
            <div className="flex flex-col md:flex-row w-[80%] md:w-[100%] items-center justify-between flex-wrap gap-[10px] md:gap-[20px]  md:px-[60px] border-t border-t-[#E2E2E4] pt-[30px]">
                <p className="n1-note order-2 md:order-1">Copyright © 2023 MessageMoment. All rights reserved.</p>
                <div className="flex flex-row items-center justify-between gap-5 order-1 md:order-2">
                    <FontAwesomeIcon icon={faXTwitter} className='nav-icon icon' size='xl' />
                    <FontAwesomeIcon icon={faInstagram} className='nav-icon icon' size='xl' />
                    <FontAwesomeIcon icon={faFacebook} className='nav-icon icon' size='xl' />
                    <FontAwesomeIcon icon={faYoutube} className='nav-icon icon' size='xl' />
                </div>
                <p className="n1-note order-3 flex flex-row items-center justify-between gap-3">
                    Designed By
                    <Image src={footerIcon} alt='image'></Image>
                </p>
            </div>
            <button onClick={handleScroll} className="scrollup-btn h-[50px] w-[50px] md:h-[80px] md:w-[80px] rounded-full bg-[#494AF8] flex items-center justify-center absolute top-[-25px] border-4 border-white md:top-[-40px] right-[50px]">
                <FontAwesomeIcon icon={faChevronUp} size="xl" style={{ color: 'white' }} />
            </button>
        </footer>
    )
}

export default Footer