import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import faqImg from '@/assets/faq-img.svg'
import mailImg from '@/assets/mailImg.svg'
import layerBlur from '@/assets/layerBlur.svg'
import frequentQuestions from '@/data/frequentQuestions'
import { faSearch, faChevronRight } from '@fortawesome/free-solid-svg-icons'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const faqs = () => {

    const showAccordion = (index) => {
        document.getElementById(`answer${index}`).classList.toggle('hidden')
        document.getElementById(`icon${index}`).classList.toggle('rotating-icon')
    }

    return (
        <>
            <Navbar />
            <section className="gradient-bg">
                <div className='flex flex-col text-center items-center justify-between gap-10 dark-text w-[80%] m-auto py-[51px]'>
                    <Image alt='image' src={faqImg} className='w-[80px] h-[80px] md:w-[128px] md:h-[128px]'></Image>
                    <h3>How can we help you?</h3>
                    <div className="flex flex-row items-center justify-between gap-10 h-[60px] w-[100%] bg-white px-[20px] rounded-md">
                        <input type="text" placeholder='Type keywords to find answers' className='p2-paragraph outline-none grow' />
                        <FontAwesomeIcon icon={faSearch} size='xl' />
                    </div>
                    <p className="p3-paragraph text-[#494AF8]">You can also browse the topics below to find what you are looking for</p>
                </div>
            </section>
            <section className="gradient-bg py-[50px]">
                <div className='flex flex-col items-start justify-between w-[80%] m-auto dark-text gap-[30px]'>
                    <h3>Frequently Asked Questions</h3>
                    <h4 className='text-[#494AF8]'>General</h4>
                    {
                        frequentQuestions.map((question, index) => {
                            return (
                                <div className="flex flex-col items-start gap-[15px] justify-between w-[100%]">
                                    <input onClick={() => showAccordion(index)} type="checkbox" id={index} className='hidden checkbox' />
                                    <label htmlFor={index} className='cursor-pointer flex flex-row items-center justify-between gap-3 checkbox-label'>
                                        <FontAwesomeIcon id={`icon${index}`} icon={faChevronRight} className='h-[10px] width-[10px]' />
                                        <h6>{question.question}</h6>
                                    </label>
                                    <p id={`answer${index}`} className="p2-paragraph answer px-[20px] text-justify hidden">{question.answer}</p>
                                    <hr className="horizontal-line" />
                                </div>
                            )
                        })
                    }
                </div>
            </section>
            <section className=" py-[75px]">
                <div className='contact-section relative py-[75px] pt-[114px] flex flex-col dark-text bg-white items-center justify-center gap-[25px] md:gap-10 w-[80%] m-auto text-center'>
                    <Image alt='image' src={mailImg} className='absolute top-[-50px] md:top-[-64px] w-[100px] h-[100px] md:h-[128px] md:w-[128px]'></Image>
                    <h4 className='text-[#494AF8] px-[20px]'>Still need help about a topic not listed?</h4>
                    <p className="p2-paragraph px-[20px]">A member of our team will respond to your enquiry shortly.</p>
                    <Link href={'/contact'} className='button'>Contact Us</Link>
                    <Image alt='image' src={layerBlur} className='absolute z-[-1]'></Image>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default faqs