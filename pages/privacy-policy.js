import React from 'react'
import policies from '@/data/privacyPolicy'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'

const privacypolicy = () => {
    return (
        <>
            <Navbar />
            <section className="gradient-bg py-[25.5px] pb-[75px] md:pb-[135px]">
                <div className='flex flex-col items-start justify-between gap-[30px] dark-text w-[80%] m-[auto]'>
                    <h3 className=''>Privacy Policy</h3>
                    <p className="p2-paragraph inline rounded-[6px] px-[36.5px] py-[11.5px] bg-white dark-text">April 1, 2023</p>
                    <div className='flex flex-col gap-[15px] md:gap-[40px] items-start justify-between'>
                        {
                            policies.map((policy, index) => {
                                return (
                                    <div key={index} className='flex flex-col items-start justify-betwen gap-[15px] md:gap-[30px] text-left md:text-justify'>
                                        <h4 className='text-[#494AF8]'>{policy.heading}</h4>
                                        <p className="p2-paragraph">{policy.paragraph}</p>
                                    </div>
                                )
                            })
                        }
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default privacypolicy