import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import mailImg from '@/assets/mailImg.svg'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'


const contact = () => {
    const [firstName, setFirstName] = useState('')

    const [lastName, setLastName] = useState('')

    const [email, setEmail] = useState('')

    const [topic, setTopic] = useState('')

    const [query, setQuery] = useState('')
    const [validQuery, setValidQuery] = useState(false)

    const [disabled, setDisabled] = useState(false)

    const [focusedInput, setFocusedInput] = useState(null)
    const [counter, setCounter] = useState(1500)

    const validation = /^.{2,}$/

    useEffect(() => {
        console.log(query.length);
        setValidQuery(validation.test(query))
        setCounter(1500 - query.length)
    }, [query])


    useEffect(() => {
        if (firstName != '' && lastName != '' && email != '' && topic != '' && query != '') {
            setDisabled(false)
        }
        else {
            setDisabled(true)
        }
    }, [firstName, lastName, email, topic, query])


    return (
        <>
            <Navbar />
            <main className='gradient-bg py-[51px] dark-text pb-[75px] md:pb-[135px]'>
                <div className='flex flex-col items-center justify-between gap-[30px] w-[90%] md:w-[80%] m-auto'>
                    <section className="flex flex-col items-center justify-between px-[66px] w-[100%] m-auto gap-[30px]">
                        <Image alt='image' src={mailImg} className='w-[80px] h-[80px] md:w-[128px] md:h-[128px]'></Image>
                        <h3>Contact Us</h3>
                        <p className="p3-paragraph text-center">
                            Need answers pr help? We might have answered your question in our <Link href={'/faqs'} className='text-[#494AF8]'>FAQs.</Link>
                            <br />
                            <br />
                            Otherwise complete this form on the topic relevant to your query.
                        </p>
                    </section>
                    <section className='border border-slate-300 rounded-xl w-[100%] px-[25px] md:px-[50px] py-[50px] bg-white'>
                        <form className="grid grid-cols-12 gap-[20px] w-[100%] dark-text">
                            <div className='col-span-12 md:col-span-6 flex flex-col items-start justify-between gap-[10px]'>
                                <label htmlFor="first-name">
                                    <p className="p3-paragraph font-semibold">First Name*</p>
                                </label>
                                <input
                                    type="text"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    onFocus={(e) => setFocusedInput(1)}
                                    onBlur={(e) => setFocusedInput(null)}
                                    id='first-name'
                                    className={`rounded-md h-[60px] px-[20px] p2-paragraph outline-none w-[100%] ${firstName === '' && focusedInput > 1 ? 'border border-b-red-500 placeholder:text-red-500' : ' border-slate-300 border'}`}
                                    placeholder='Enter your First Name'
                                />
                            </div>
                            <div className='col-span-12 md:col-span-6 flex flex-col items-start justify-between gap-[10px]'>
                                <label htmlFor="last-name">
                                    <p className="p3-paragraph font-semibold">Last Name*</p>
                                </label>
                                <input
                                    type="text"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    onFocus={(e) => setFocusedInput(2)}
                                    onBlur={(e) => setFocusedInput(null)}
                                    id='last-name'
                                    className={`rounded-md h-[60px] px-[20px] p2-paragraph outline-none w-[100%] ${lastName === '' && focusedInput > 2 ? 'border border-b-red-500 placeholder:text-red-500' : ' border-slate-300 border'}`}
                                    placeholder='Enter your Last Name'
                                />
                            </div>
                            <div className='col-span-12 flex flex-col items-start justify-between gap-[10px]'>
                                <label htmlFor="email">
                                    <p className="p3-paragraph font-semibold">Email Address*</p>
                                </label>
                                <input
                                    type="text"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    onFocus={(e) => setFocusedInput(3)}
                                    onBlur={(e) => setFocusedInput(null)}
                                    id='email'
                                    className={`rounded-md h-[60px] px-[20px] p2-paragraph outline-none w-[100%] ${email === '' && focusedInput > 3 ? 'border border-b-red-500 placeholder:text-red-500' : ' border-slate-300 border'}`}
                                    placeholder='Enter your Email Address'
                                />
                            </div>
                            <div className='col-span-12 flex flex-col items-start justify-between gap-[10px]'>
                                <label htmlFor="topic">
                                    <p className="p3-paragraph font-semibold">Select a Topic*</p>
                                </label>
                                <input
                                    type="text"
                                    id='topic'
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    onFocus={(e) => setFocusedInput(4)}
                                    onBlur={(e) => setFocusedInput(null)}
                                    className={`rounded-md h-[60px] px-[20px] p2-paragraph outline-none w-[100%] ${topic === '' && focusedInput > 4 ? 'border border-b-red-500 placeholder:text-red-500' : ' border-slate-300 border'}`}
                                    placeholder='Select'
                                />
                            </div>
                            <div className='col-span-12 flex flex-col items-start justify-between gap-[10px]'>
                                <label htmlFor="query" className='flex flex-row w-[100%] items-center justify-between'>
                                    <p className="p3-paragraph font-semibold">Query*</p>
                                    <p className="n2-note dark-text">{counter} characters left</p>
                                </label>
                                <textarea
                                    id='query'
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    onFocus={(e) => setFocusedInput(5)}
                                    onBlur={(e) => setFocusedInput(null)}
                                    className={`text-area p2-paragraph outline-none w-[100%] ${!validQuery && query != '' || counter <= 0 ? 'border border-b-red-500 placeholder:text-red-500' : ' border-slate-300 border'}`}
                                    rows={10}
                                    placeholder='Enter your query here'
                                />
                            </div>
                            <div className='col-span-12 flex flex-row items-start justify-between gap-[10px] w-[100%]'>
                                <button disabled={disabled} className={`button ${disabled ? 'bg-[#cccccc]' : '#494AF8'}`}>Send</button>
                            </div>
                        </form>
                    </section>
                </div>
            </main>
            <Footer />
        </>
    )
}

export default contact

// Account ID: a356366473b08401985bd903905530a1
// Site Key: 0x4AAAAAAAJnI7d6kiPThrhh
// Secret Key: 0x4AAAAAAAJnI0vA6iEZmXcV3TOUkVNHGI4