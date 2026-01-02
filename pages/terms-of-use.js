import React from 'react'
import Link from 'next/link'
import termsAndCondition from '@/data/termsAndConditions'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'

const Terms = () => {
    return (
        <>
            <Navbar />
            <section className=" gradient-bg py-[25.5px] pb-[64px] md:pb-[136px]">
                <div className='flex flex-col items-start justify-between gap-30px dark-text w-[80%] m-auto'>
                    <h3 className='py-[18px]'>Terms and Conditions of Use</h3>
                    <p className="p2-paragraph inline rounded-[6px] px-[36.5px] py-[11.5px] bg-white dark-text">April 1, 2023</p>
                    {
                        termsAndCondition.map((term, index) => {
                            return (
                                <div key={index} className='pt-[42px] flex flex-col items-start justify-betwen gap-[30px] text-justify'>
                                    <h4 className='text-[#494AF8]'>{term.heading}</h4>
                                    <p className="p2-paragraph">{term.paragraph}</p>
                                </div>
                            )
                        })
                    }
                    <hr className='horizontal-line mt-[30px]' />
                    <div className='pt-[42px] flex flex-col items-start justify-betwen gap-[30px] text-left md:text-justify w-[100%] m-auto'>
                        <h4 className='text-[#494AF8]'>Credits</h4>
                        <div className="flex flex-col items-start justify-between gap-1">
                            <Link href='https://www.flaticon.com/authors/basic-sheer/flat/8?author_id=1&type=standard' className="p2-paragraph">https://www.flaticon.com/authors/basic-sheer/flat/8?author_id=1&type=standard</Link>
                            <p className="p2-paragraph text-[#999999]">Under Flaticon License</p>
                        </div>
                        <div className="flex flex-col flex-wrap items-start justify-between gap-1">
                            <Link href='https://www.freepik.com/free-vector/digital-device-mockup_4168605.htm#query=multi%20device%20mockup&position=23&from_view=search&track=ais"' className="p2-paragraph">https://www.freepik.com/free-vector/ digital-device-mockup_4168605.htm#query=multi% 20device% 20mockup& position=23&from_ view=search&track=ais"</Link>
                            <p className="p2-paragraph text-[#999999]">Image by rawpixel.com on Freepik</p>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default Terms