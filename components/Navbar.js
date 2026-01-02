import React from 'react'
import logo from '@/assets/logo.svg'
import whiteLogo from '@/assets/whiteLogo.svg'
import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faXTwitter, faTwitter, faInstagram, faYoutube } from '@fortawesome/free-brands-svg-icons'
import navTogglerImg from '@/assets/navToggler.svg'
import closeIcon from '@/assets/closeIcon.svg'
import footerIcon from '@/assets/footer-icon.svg'


const Navbar = () => {

    const showNavbar = () => {
        const navbar = document.getElementById('mobile-nav');
        navbar.classList.remove('hidden')
        navbar.classList.add('flex')
    }

    const closeNavbar = () => {
        const navbar = document.getElementById('mobile-nav');
        navbar.classList.remove('flex')
        navbar.classList.add('hidden')
    }

    return (
        <>
            <nav className="flex flex-row items-center justify-between bg-white w-[100vw] h-[85px] md:px-[60px] px-[20px]">

                <div className="flex flex-row items-center justify-between gap-6">
                    <Link href={'/'}>
                        <Image src={logo} alt='logo'></Image>
                    </Link>
                    <Link href='/about' className='link hidden md:block'>About</Link>
                    <Link href='/faqs' className='link hidden md:block'>Help & Support</Link>
                </div>
                <div className="hidden md:flex flex-row items-center justify-between gap-5">
                    <FontAwesomeIcon icon={faTwitter} className='nav-icon icon' size='xl' />
                    <FontAwesomeIcon icon={faInstagram} className='nav-icon icon' size='xl' />
                    <FontAwesomeIcon icon={faFacebook} className='nav-icon icon' size='xl' />
                    <FontAwesomeIcon icon={faYoutube} className='nav-icon icon' size='xl' />
                    <button className='button'>Start</button>
                </div>
                <button onClick={showNavbar} className="flex items-center justify-center h-[46px] w-[46px] bg-[#494AF8] md:hidden rounded-md">
                    <Image src={navTogglerImg} alt='image'></Image>
                </button>

            </nav>
            {/* mobile nav */}
            <div id='mobile-nav' className="z-50 md:hidden hidden bg-[#494AF8] absolute top-0 left-0  flex-col items-center justify-between h-screen w-screen px-5 text-white">
                <div className="w-[100vw] h-[83px] px-[20px] flex flex-row items-center justify-between border-b border-b-[#6B6CFA]">
                    <Link href={'/'}>
                        <Image src={whiteLogo} alt='image'></Image>
                    </Link>
                    <button onClick={closeNavbar} className='flex items-center justify-center h-[46px] w-[46px] bg-[#494AF8]'>
                        <Image src={closeIcon} alt='image'></Image>
                    </button>
                </div>
                <div className='grow'>
                    <div className="flex flex-col items-center justify-between gap-[11px] text-center text-white py-[53px] w-[80vw] border-b border-b-[#6B6CFA]">
                        <Link href={'/about'}>About</Link>
                        <Link href={'/faqs'}>Help & Support</Link>
                        <Link href={'/privacy-policy'}>Privacy Policy</Link>
                        <Link href={'/terms-of-use'}>Terms of Use</Link>
                    </div>
                    <div className='pt-[30px]'>
                        <button className="button bg-white dark-text w-[100%]">
                            Start
                        </button>
                    </div>
                </div>
                <div className="w-[80vw] flex flex-col items-center justify-center gap-[10px] py-[30px] border-t border-t-[#6B6CFA]">
                    <div className="flex flex-row items-center justify-between gap-5">
                        <FontAwesomeIcon icon={faXTwitter} className='mob-nav-icon icon' size='xl' />
                        <FontAwesomeIcon icon={faInstagram} className='mob-nav-icon icon' size='xl' />
                        <FontAwesomeIcon icon={faFacebook} className='mob-nav-icon icon' size='xl' />
                        <FontAwesomeIcon icon={faYoutube} className='mob-nav-icon icon' size='xl' />
                    </div>
                    <p className="n1-note pt-[20px] pb-[10px]">Copyright © 2023 MessageMoment. All rights reserved.</p>
                    <p className="n1-note flex flex-row items-center justify-between gap-3">
                        Designed By
                        <Image src={footerIcon} alt='image' className='fill-white'></Image>
                    </p>
                </div>
            </div>
        </>
    )
}

export default Navbar