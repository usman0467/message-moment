import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import cookies from '@/data/cookies'
import cookiesIcon from '@/assets/cookiesIcon.svg'
import { faClose, faChevronRight, faXmark, faCheck } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useCookieContext } from '@/context/cookiesContext';

const Cookies = () => {

    const { cookiePreferences, updateCookiePreferences } = useCookieContext();
    const [newPreferences, setNewPreferences] = useState({});

    const [necessaryCookies, setNecessaryCookies] = useState(true)
    const [performanceCookies, setPerformanceCookies] = useState(false)
    const [advertisementCookies, setAdvertisementCookies] = useState(false)

    useEffect(() => {
        setNewPreferences({
            necessaryCookies: necessaryCookies,
            performanceCookies: performanceCookies,
            advertisementCookies: advertisementCookies
        })
        console.log(newPreferences);
        console.log(cookiePreferences);
        updateCookiePreferences(newPreferences)
    }, [necessaryCookies, performanceCookies, advertisementCookies])


    const closeCookiesDiv = () => {
        const cookiesDiv = document.getElementById('cookies-div');
        cookiesDiv.classList.remove('flex')
        cookiesDiv.classList.add('hidden')
        setPerformanceCookies(true)
        setAdvertisementCookies(true)
    }

    const acceptAllCookies = () => {
        const cookiesDiv = document.getElementById('cookies-div');
        cookiesDiv.classList.remove('flex')
        cookiesDiv.classList.add('hidden')
        setNecessaryCookies(true)
        setPerformanceCookies(true)
        setAdvertisementCookies(true)
    }

    const rejectAllCookies = () => {
        const cookiesDiv = document.getElementById('cookies-div');
        cookiesDiv.classList.remove('flex')
        cookiesDiv.classList.add('hidden')
        setNecessaryCookies(true)
        setPerformanceCookies(false)
        setAdvertisementCookies(false)
    }

    const chooseCookies = () => {
        const preferencesSection = document.getElementById('cookies-preferences')
        const cookiesSection = document.getElementById('cookies-div')
        preferencesSection.classList.add('flex')
        preferencesSection.classList.remove('hidden')
        cookiesSection.classList.add('hidden')
        cookiesSection.classList.remove('flex')

    }

    const rejectAllCookiesPreferences = () => {
        const cookiesPreferencesSection = document.getElementById('cookies-preferences');
        cookiesPreferencesSection.classList.remove('flex')
        cookiesPreferencesSection.classList.add('hidden')
        setNecessaryCookies(true)
        setPerformanceCookies(false)
        setAdvertisementCookies(false)
    }

    const acceptAllCookiesPreferences = () => {
        const cookiesPreferencesSection = document.getElementById('cookies-preferences');
        cookiesPreferencesSection.classList.remove('flex')
        cookiesPreferencesSection.classList.add('hidden')
        setNecessaryCookies(true)
        setPerformanceCookies(true)
        setAdvertisementCookies(true)
    }

    const closeCookiesPreferencesSection = () => {
        const cookiesPreferencesSection = document.getElementById('cookies-preferences');
        cookiesPreferencesSection.classList.remove('flex')
        cookiesPreferencesSection.classList.add('hidden')
    }

    const saveSettings = () => {
        const cookiesPreferencesSection = document.getElementById('cookies-preferences');
        cookiesPreferencesSection.classList.remove('flex')
        cookiesPreferencesSection.classList.add('hidden')
    }

    const showAccordion = (index) => {
        document.getElementById(`answer${index}`).classList.toggle('hidden')
        document.getElementById(`icon${index}`).classList.toggle('rotating-icon')
    }

    return (
        <main className='absolute z-[50] '>
            <div className='relative z-[50] h-[calc(100vh-85px)] w-[90%] m-auto md:w-[100vw] overflow-x-hidden'>
                <section id='cookies-div' className=' fixed w-[100%] md:w-[440px] m-auto md:left-[calc(100vw-470px)] left-[1px] right-[20px] bottom-[20px] md:right-[20px] '>
                    <div className='relative md:h-[300px] pt-[50px] pb-[20px] md:pt-0 md:pb-0 md:w-[440px] w-[95%] m-auto bg-white rounded-xl dark-text border border-slate-300 flex items-center justify-center text-center'>
                        <div className='flex flex-col items-center justify-center gap-5  w-[90%] m-auto'>
                            <Image src={cookiesIcon} alt='Cookies Icon' className='absolute h-[80px] w-[80px] md:top-[-30px] md:left-[-20px] top-[-40px] left-[calc((85.5vw-80px))/2]'></Image>
                            <h4 className='text-[#494AF8]'>We use cookies</h4>
                            <p className="p2-paragraph">Hi, this website uses essential cookies to ensure its proper operation and tracking cookies to understand how you interact with it. The latter will be set only after consent.
                                <button className='underline' onClick={chooseCookies}> Let me choose</button>
                            </p>
                            <div className='flex flex-row items-center justify-center gap-5 w-[100%]'>
                                <button className="button" onClick={acceptAllCookies}>Accept All</button>
                                <button className="button bg-[#ECECED] dark-text" onClick={rejectAllCookies}>Reject All</button>
                            </div>
                            <FontAwesomeIcon icon={faClose} className='nav-icon icon absolute top-[20px] right-[20px]' size='xl' onClick={closeCookiesDiv} />
                        </div>
                    </div>
                </section>
                <section id='cookies-preferences' className=' fixed top-[110px] md:left-[calc((100vw-690px)/2)] hidden items-center justify-cente z-50 dark-text m-auto'>
                    <div className='flex flex-col items-center justify-between gap-5 h-[80vh] w-[95%] md:w-[690px] m-auto text-center bg-white opacity-100 z-50 px-[20px] rounded-2xl border border-slate-400'>
                        <div className="modal-header flex flex-row py-[20px] items-center justify-between w-full h-[75px] border-b border-b-[#EEEEEE] pl-[70px] md:pl-[120px]">
                            <Image src={cookiesIcon} alt='Cookies Icon' className='absolute h-[60px] w-[60px] md:h-[80px] md:w-[80px] top-[-20px] md:top-[-30px] left-[40px]'></Image>
                            <h4>Cookies Preferences</h4>
                            <FontAwesomeIcon icon={faClose} className='nav-icon icon cursor-pointer' size='xl' onClick={closeCookiesPreferencesSection} />
                        </div>
                        <div className="modal-content flex flex-col text-left items-start justify-start gap-[10px] grow overflow-y-scroll py-3">
                            <p className="p3-paragraph text-[#494AF8]">
                                Cookie Usage
                            </p>
                            <p className="p2-paragraph">
                                This website uses cookies to ensure the basic functionalities of the website and to enhance your online experience. You can choose for each category to opt-in/out whenever you want. For more details relative to cookies and other sensitive data, please read the full <Link href={'/privacy-policy'} className='underline underline-offset-4'>Privacy Policy</Link>.
                            </p>
                            {
                                cookies.map((cookieData, index) => {
                                    return (
                                        <div className="flex flex-col items-start gap-[15px] justify-between w-[100%] bg-[#FAFAFA] border border-slate-300 p-[20px] rounded-md">
                                            <input onClick={() => showAccordion(index)} type="checkbox" id={index} className='hidden checkbox' />
                                            <div className="flex flex-row items-center justify-between w-full">
                                                <label htmlFor={index} className='flex flex-row items-center justify-between gap-3 cursor-pointer'>
                                                    <FontAwesomeIcon id={`icon${index}`} icon={faChevronRight} className='h-[10px] width-[10px]' />
                                                    <p className='p2-paragraph'>{cookieData.heading}</p>
                                                </label>
                                                <div className="onoffswitch">
                                                    <input type="checkbox" name="onoffswitch" className="onoffswitch-checkbox" id={`myonoffswitch${index}`} defaultChecked={`myonoffswitch${index}` === `myonoffswitch0`} disabled={`myonoffswitch${index}` === `myonoffswitch0`} />
                                                    <label className="onoffswitch-label" for={`myonoffswitch${index}`}>
                                                        <span className="onoffswitch-inner"></span>
                                                        <span className="onoffswitch-switch"></span>
                                                    </label>
                                                </div>
                                            </div>
                                            <div id={`answer${index}`} className="p2-paragraph answer px-[20px] text-justify hidden flex-col items-start justify-between gap-[20px]">
                                                <div className='p2-paragraph'>{cookieData.description}</div>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                            <div className="flex flex-col items-start justify-between gap-3 bg-white rounded-md border border-slate-300 py-5 px-5">
                                <p className="p3-paragraph text-[#494AF8]">More Information</p>
                                <p className="p2-paragraph">
                                    For any queries in relation to our policy on cookies and your choices, please <Link href={'/contact'} className='underline underline-offset-4'>Contact Us</Link>.
                                </p>
                            </div>
                        </div>
                        <div className="modal-footer md:h-[96px] flex flex-col justify-center md:flex-row items-center md:justify-between w-full border-t border-t-slate-300 z-50 gap-3 py-3">
                            <div className='flex flex-row items-center justify-center gap-5'>
                                <button className="button" onClick={acceptAllCookiesPreferences}>Accept All</button>
                                <button className="button bg-[#ECECED] dark-text" onClick={rejectAllCookiesPreferences}>Reject All</button>
                            </div>
                            <button className="button bg-[#ECECED] dark-text" onClick={saveSettings}>Save Settings</button>
                        </div>
                    </div>
                </section>
            </div>
        </main >
    )
}

export default Cookies