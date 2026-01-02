import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import logo from '@/assets/logo.svg'
import layerBlur from '@/assets/lg-layer-blur.svg'

const GeneralNotification = (props) => {
    const { img, bigHeading, heading, otherLink, otherLinkPath, message, link, buttonText, captcha } = props
    return (
        <main
            className='flex flex-col items-center justify-between h-screen'
        >
            <section
                className="flex-none w-full flex items-center justify-center h-[85px] border-t-[5px] border-[#494AF8] bg-white"
            >
                <Link href={'/'}>
                    <Image
                        src={logo}
                        alt='logo'>
                    </Image>
                </Link>
            </section>
            <section
                className="gradient-bg w-full grid place-items-center grow"
            >
                <div
                    className={` w-[90%] md:w-[70%] m-auto py-[40px] pt-[100px] mt-[100px] border border-[#0000001a] rounded-[10px] text-center flex flex-col items-center justify-center gap-[30px] bg-white relative px-[20px] md:px-[150px]`}
                >
                    <Image
                        src={img}
                        alt='image'
                        className='absolute top-[-50px] md:top-[-64px] h-[100px] w-[100px] md:h-[128px] md:w-[128px]'
                    ></Image>
                    <Image
                        src={layerBlur}
                        alt='image'
                        className='absolute z-[-1] top-[-280px]'
                    >
                    </Image>
                    {
                        bigHeading && (
                            <h1 className='_404 text-[#494AF8]'>{bigHeading}</h1>
                        )
                    }
                    <h4
                        className='text-[#494AF8]'
                    >
                        {heading}
                    </h4>
                    {
                        otherLink && (
                            <Link
                                href={otherLinkPath}
                                className="button bg-transparent dark-text p-0"
                            >
                                {otherLink}
                            </Link>
                        )
                    }
                    {
                        message && (
                            <p
                                className="p2-paragraph">
                                {message}
                            </p>
                        )
                    }
                    {
                        buttonText && (
                            <Link
                                href={link}
                                className="button"
                            >
                                {buttonText}
                            </Link>
                        )
                    }
                    {
                        captcha && (
                            <p className='p2-paragraph'>This div is for captcha</p>
                        )
                    }
                </div>
            </section>
            <section className="flex-none py-[40px]">
                <p className="n1-note">Copyright © 2023 MessageMoment. All rights reserved.</p>
            </section>
        </main>
    )
}

export default GeneralNotification