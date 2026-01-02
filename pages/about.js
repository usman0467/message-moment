import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import person_1_img from '@/assets/about-person-1.svg'
import person_2_img from '@/assets/about-person-2.svg'
import person_3_img from '@/assets/about-person-3.svg'
import person_4_img from '@/assets/about-person-4.svg'
import person_5_img from '@/assets/about-person-5.svg'
import person_6_img from '@/assets/about-person-6.svg'
import person_7_img from '@/assets/about-person-7.svg'
import person_8_img from '@/assets/about-person-8.svg'
import person_9_img from '@/assets/about-person-9.svg'
import person_0_img from '@/assets/about-person-0.svg'
import bulbImg from '@/assets/bulb-img.svg'
import hashMessageImg from '@/assets/hash-message.svg'

const about = () => {
    return (
        <>
            <Navbar />
            <main className='dark-text pb-[90px]'>
                <section className="w-[90%] md:w-[80%] m-auto flex flex-col items-center justify-start  gap-[30px] pt-[20px] md:pt-[51px] text-center pb-[100px] md:pb-[170px]">
                    <h2 className=''>Welcome to MessageMoment</h2>
                    <p className="p3-paragraph text-[#494AF8] md:w-[50%]">
                        The untraceable live chat service that allows you to have a private, discreet and secure conversation with anyone, anywhere.
                    </p>
                </section>
                <section className="gradient-bg">
                    <div className=' flex flex-col items-center justify-between text-center gap-[30px] relative w-[90%] md:w-[80%] m-auto'>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-[10px] md:gap-[20px] absolute top-[-65px] md:top-[-121px]">
                            <Image alt='image' src={person_1_img} className='md:w-[260px] md:h-[240px] w-[180px] h-[150px]rounded-[20px]'></Image>
                            <Image alt='image' src={person_2_img} className='md:w-[260px] md:h-[240px] w-[180px] h-[150px]rounded-[20px]'></Image>
                            <Image alt='image' src={person_3_img} className='md:w-[260px] md:h-[240px] w-[180px] h-[150px]rounded-[20px]'></Image>
                            <Image alt='image' src={person_4_img} className='md:w-[260px] md:h-[240px] w-[180px] h-[150px]rounded-[20px]'></Image>
                        </div>
                        <p className="subtitle pt-[300px] md:pb-[131px] pb-[70px]  sm:pt-[100px]  md:pt-[200px]  md:w-[70%]">It is said that words cannot be unspoken, but they can be unwritten with MessageMoment’s in-the-moment chat service that guarantees your conversation is history. Start chatting now and experience the privacy and security of MessageMoment.</p>
                        <div className='bg-[#494AF8] rounded-[20px]'>
                            <div className="flex flex-col items-center justify-center gap-[20px] text-white relative w-[90%] md:w-[80%] m-auto py-[80px] md:py-[120px]">
                                <Image alt='image' src={hashMessageImg} className='absolute top-[-50px] md:top-[-64px] md:h-[128px] h-[100px] w-[100px] md:w-[128px]'></Image>
                                <h3>
                                    We believe that words can be a powerful tool for connection and communication, but it's also true that words cannot be unspoken.
                                </h3>
                                <p className="subtitle">
                                    That's why we created a live chat service that lets you unwrite those words, with a unique chat link and a secure, in-the-moment chat experience.
                                </p>
                                <div className='absolute bottom-[-90px] md:bottom-[-121px]'>
                                    <Image alt='image' src={person_5_img} className='h-[180px] md:h-[242px]'></Image>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col px-[30px] py-[50px] md:pt-[130px] md:py-[70px] items-center justify-between gap-[30px] ">
                            <p className="subtitle">
                                Our team has developed a platform that is not only simple and easy to use, but also guarantees your conversation will be history. With no account registration necessary and a mobile-responsive design, you can chat on the go, without leaving a trace. It never happened! Our unique security features include the option to "Make Secure," by sharing a token password, ensuring that only those you invite can enter the chat.
                            </p>
                            <button className="button">
                                Try MessageMoment
                            </button>
                        </div>
                    </div>
                </section>
                <section className="gradient-bg">
                    <div className='w-[90%] md:w-[80%] m-auto py-[94px] md:py-[141px] flex flex-col md:flex-row items-center justify-between gap-[60px]'>
                        <Image alt='image' src={person_6_img} className='basis-1/2 order-first '></Image>
                        <div className="flex flex-col items-center basis-1/2 order-last justify-between gap-[30px]">
                            <h2>We take the privacy of our users seriously</h2>
                            <p className="subtitle">We have implemented the appropriate security measures to protect your data. We understand the importance of having a safe and secure space to communicate, and MessageMoment provides just that.</p>
                        </div>
                    </div>
                </section>
                <section className="gradient-bg">
                    <div className='w-[90%] md:w-[80%] py-[94px] md:py-[141px] m-auto flex flex-col md:flex-row items-center justify-between gap-[60px]'>
                        <div className="flex basis-1/2 md:order-first order-last flex-col items-center justify-between gap-[30px]">
                            <h2>The solution you've been searching for</h2>
                            <p className="subtitle">Our mission is to provide a reliable and trustworthy platform for discreet conversations between known parties. Whether you're looking to keep a conversation private or just need a secure space to communicate, MessageMoment is the solution you've been searching for.</p>
                        </div>
                        <Image alt='image' src={person_7_img} className='basis-1/2 order-first md:order-last'></Image>
                    </div>
                    {/* here below */}
                    <div className='bg-[#363C4F] rounded-[20px] w-[90%] md:w-[80%] m-auto text-center'>
                        <div className="flex flex-col items-center justify-center gap-[20px] text-white relative w-[90%] md:w-[80%] m-auto py-[80px] md:py-[120px] md:pb-[150px] pb-[100px]">
                            <Image alt='image' src={bulbImg} className='absolute top-[-40px] md:top-[-64px] md:h-[128px] h-[80px] w-[80px] md:w-[128px]'></Image>
                            <h3>
                                We are dedicated to delivering an unparalleled user experience and are always looking for ways to improve our services.
                            </h3>
                            <p className="subtitle">
                                If you have any questions, concerns, feedback or would like to advertise with MessageMoment, please do not hesitate to Contact Us.
                            </p>
                            <div className='absolute bottom-[-100px] md:bottom-[-121px] md:grid grid-cols-4 gap-[12px] md:gap-[20px] flex flex-row items-center justify-between overflow-x-scroll w-[100vw] md:w-[100%] no-scrollbar'>
                                <Image alt='image' src={person_8_img} className='h-[200px] md:h-[242px] w-[160px] md:w-[auto]'></Image>
                                <Image alt='image' src={person_9_img} className='h-[200px] md:h-[242px] w-[320px] md:w-[auto]  md:col-span-2 '></Image>
                                <Image alt='image' src={person_0_img} className='h-[200px] md:h-[242px] w-[160px] md:w-[auto]'></Image>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-between gap-[30px] pt-[150px] text-center w-[90%] md:w-[80%] m-auto">
                        <p className="subtitle">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam quis nibh id nunc commodo scelerisque. Donec neque justo, hendrerit quis laoreet sed, consectetur vitae enim. Vestibulum elementum urna eu lectus feugiat laoreet. Donec tincidunt libero et urna laoreet accumsan. Curabitur at porta lectus, eget maximus neque. Nulla pellentesque nunc turpis, id interdum lacus consequat non. Donec nec placerat augue, nec vehicula metus.
                        </p>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}

export default about