import React, { useState } from 'react'
import Image from 'next/image'
import speakFreelyImg from '@/assets/speak-freely-img.svg'
import screensImg from '@/assets/screensImg.svg'
import messageTimeImg from '@/assets/messageTimeImg.svg'
import secureImg from '@/assets/secure.svg'
import privateImg from '@/assets/private.svg'
import browserBasedImg from '@/assets/browserBased.svg'
import projectImg from '@/assets/projectMode.svg'
import gptImg from '@/assets/gptImg.svg'
import phone from '@/assets/phone.svg'
import desktop from '@/assets/desktop.svg'
import tablet from '@/assets/tablet.svg'
import tv from '@/assets/tv.svg'
import consoles from '@/assets/consoles.svg'
import leftArrowImg from '@/assets/leftArrow.svg'
import rightArrowImg from '@/assets/rightArrow.svg'
import Navbar from '@/components/Navbar'
import steps from '@/data/steps'
import Footer from '@/components/Footer'
import LinkGenerator from './linkGenerator'
import Cookies from '@/components/Cookies'

const index = () => {
  const [selectedCard, setSelectedCard] = useState(1)
  const [cardParagraph, setCardParagraph] = useState('Start a chat session by clicking the "Open Chat" button on our site and receive a link. Optionally, make the chat secure by generating a token password.')

  const scrollLeft = () => {
    const targetElementFromLeft = document.getElementById('horizontal');
    targetElementFromLeft.scrollLeft -= 180
  }

  const scrollRight = () => {
    const targetElementFromRight = document.getElementById('horizontal');
    targetElementFromRight.scrollLeft += 180
  }
  const scrollLeft1 = () => {
    const targetElementFromLeft = document.getElementById('horizontal1');
    targetElementFromLeft.scrollLeft -= 180
  }

  const scrollRight1 = () => {
    const targetElementFromRight = document.getElementById('horizontal1');
    targetElementFromRight.scrollLeft += 180
  }

  return (
    <main className=''>
      <Navbar />
      <Cookies />
      <section className="gradient-bg py-[30px] md:py-[77px]">
        <div className='w-[90%] m-auto md:ml-[85px]'>
          <div className="landing-img relative rounded-[20px] gap-[20px] flex flex-col items-center justify-center text-center py-[60px] pb-[100px] md:py-[215px]">
            <h1 className="font-semibold white-text w-[90%] md:w-[80%]">The real meaning to personal</h1>
            <h5 className='white-text w-[80%]'>A reliable and trustworthy platform for discreet conversation between known parties</h5>
            <div className='w-[100%] md:w-[90%] m-auto absolute md:bottom-[-200px] bottom-[-420px]'>
              <LinkGenerator />
            </div>
          </div>
        </div>
      </section>
      <section className="dark-text gradient-bg py-[95px] pt-[450px] md:pt-[190px]">
        <div className='flex flex-col md:flex-row items-center justify-between w-[85%] md:w-[80%] m-auto'>

          <div className="basis-1/2 flex flex-col gap-[40px] items-start justify-between">
            <h2>Speak freely and without concern</h2>
            <p className="subtitle">It is said that words cannot be unspoken, but they can be unwritten with MessageMoment’s in-the-moment chat service that guarantees your conversation is history. Start chatting now and experience the privacy and security of MessageMoment.</p>
          </div>
          <Image src={speakFreelyImg} alt='image' className='basis-1/2 order-first md:order-last'></Image>
        </div>
      </section>
      <section className="bg-[#494AF8] white-text py-[40px] md:py-[76px]">
        <div className='w-[90%] md:w-[80%] m-auto flex flex-col items-center justify-center text-center'>
          <h2 className='md:w-[80%]'>Say what you want, when you want, with those you know</h2>
          <Image src={screensImg} alt='image'></Image>
          {/* main grid */}
          <div className="flex flex-row items-center justify-center gap-5 w-[100vw] md:w-[100%] relative">
            <Image src={leftArrowImg} alt='image' onClick={scrollLeft1} className='absolute top-[78px] left-[20px] md:relative md:top-[0px] z-30'></Image>
            <div id={'horizontal1'} className="horizontal flex flex-row items-center justify-between md:gap-5 m-auto gap-[12px] overflow-x-scroll md:no-scrollbar w-[100vw] md:w-[100%] pb-5 md:pb-0 md:mx-[20px]">
              {
                steps.map((step) => (
                  <label key={step.id} className={`flex flex-col ${step.id === selectedCard ? 'md:basis-1/2 min-w-[180px] h-[180px] md:min-w-[475px] bg-white dark-text pt-[50px] items-center justify-end md:items-start md:justify-start py-5 md:px-[90px]' : 'min-w-[180px] h-[180px] md:min-w-[260px] py-[20px] md:basis-1/5 items-center justify-end gap-5 bg-[#6D6EF9]'} rounded-[20px] md:h-[242px] relative px-[20px] ${step.id === 1 ? 'ml-[60px] md:ml-0' : step.id === 4 ? 'mr-[60px] md:mr-0' : ''}`}>
                    <input type="radio" name="slidingRadio" className='hidden' id={`radio-${step.id}`} onClick={e => { setSelectedCard(step.id); setCardParagraph(step.paragrapgh) }} />
                    <h2 className={`absolute top-[20px] md:left-[30px]  left-[15px] ${step.id === selectedCard ? 'text-[#494AF8]' : 'text-[#B4B5FC]'}`}>{step.id}</h2>
                    <Image src={step.img} alt='image'></Image>
                    <div className={`flex flex-col items-center justify-center gap-1 ${step.id === selectedCard ? 'md:absolute bottom-[20px] left-[30px]' : 'relative'}`}>
                      <p className='n2-note'>{step.name}</p>
                      <h4>{step.heading}</h4>
                    </div>
                  </label>
                ))
              }
            </div>
            <Image src={rightArrowImg} alt='image' onClick={scrollRight1} className='absolute right-[20px] top-[78px] md:relative md:top-[0]'></Image>
          </div>
          <h6 className='pt-[40px] md:w-[80%] md:pt-[76px]'>{cardParagraph}</h6>
        </div>
      </section>
      <section className="dark-text">
        <div className='w-[90%] md:w-[80%] flex flex-col md:flex-row items-center justify-between py-[80px] m-auto gap-[40px]'>
          <Image src={messageTimeImg} alt='image' className='basis-1/2'></Image>
          <div className="flex flex-col basis-1/2 gap-5 items-start justify-between">
            <h2>Your message only lasts a moment</h2>
            <p className="subtitle">We believe that words can be a powerful tool for connection and communication, but it's also true that words cannot be unspoken. That's why we created a live chat service that lets you unwrite those words, with a unique chat link and a secure, in-the-moment chat experience.</p>
          </div>
        </div>
      </section>
      <section className="bg-[#363C4F] py-[60px] md:py-[70px] text-white text-center">
        <div className='w-[90%] md:w-[80%] flex flex-col items-center justify-center gap-10 m-auto'>
          <h2>Discover more from MessageMoment</h2>
          {/* ----------------- */}
          <div className="flex flex-row items-center justify-between gap-5">
            <Image src={leftArrowImg} alt='image' onClick={scrollLeft} className='md:relative md:block hidden'></Image>
            <div id='horizontal' className='horizontal gap-[12px] md:gap-[20px] flex flex-row items-center justify-between overflow-x-scroll w-[100vw] md:w-[80vw] dark-text md:no-scrollbar px-[30px] pb-5'>
              <Image src={leftArrowImg} alt='image' onClick={scrollLeft} className='absolute left-[20px] md:hidden '></Image>
              <div className="flex flex-col items-center justify-center gap-5 min-h-[180px] min-w-[180px] md:min-h-[242px] md:min-w-[260px] bg-white rounded-[20px] ml-[50px] md:ml-0">
                <Image src={secureImg} alt='image'></Image>
                <h4>Secure</h4>
              </div>
              <div className="flex flex-col items-center justify-center gap-5 min-h-[180px] min-w-[180px] md:min-h-[242px] md:min-w-[260px] bg-white rounded-[20px]">
                <Image src={privateImg} alt='image'></Image>
                <h4>Private</h4>
              </div>
              <div className="flex flex-col items-center justify-center gap-5 min-h-[180px] min-w-[180px] md:min-h-[242px] md:min-w-[260px] bg-white rounded-[20px]">
                <Image src={browserBasedImg} alt='image'></Image>
                <h4>Browser Based</h4>
              </div>
              <div className="flex flex-col items-center justify-center gap-5 min-h-[180px] min-w-[180px] md:min-h-[242px] md:min-w-[260px] bg-white rounded-[20px] relative mr-[50px] md:mr-0">
                <Image src={projectImg} alt='image'></Image>
                <h4>Project Mode</h4>
                <Image src={gptImg} className='absolute top-[10px] right-[5px] md:top-[15px] md:right-[20px] md:h-[50px] md:w-[70px] h-[34px] w-[50px]'></Image>
              </div>
              <Image src={rightArrowImg} onClick={scrollRight} className=' md:hidden absolute right-[20px]' alt='image'></Image>
            </div>
            <Image src={rightArrowImg} alt='image' onClick={scrollRight} className=' md:relative hidden md:block'></Image>
          </div>
          <div className="flex flex-col items-center justify-between gap-10">
            <h4>Use MessageMoment on any device via browser <sup>1</sup> </h4>
            <div className="flex flex-row items-start justify-between gap-[20px] md:gap-[50px]">
              <div className="flex flex-col items-center justify-between gap-5">
                <Image src={phone} alt='image'></Image>
                <p className='p2-paragraph'>Mobile</p>
              </div>
              <div className="flex flex-col items-center justify-between gap-5">
                <Image src={desktop} alt='image'></Image>
                <p className='p2-paragraph'>Desktop</p>
              </div>
              <div className="flex flex-col items-center justify-between gap-5">
                <Image src={tablet} alt='image'></Image>
                <p className='p2-paragraph'>Tablet</p>
              </div>
              <div className="flex flex-col items-center justify-between gap-5">
                <Image src={tv} alt='image'></Image>
                <p className='p2-paragraph'>Smart TV</p>
              </div>
              <div className="flex flex-col items-center justify-between gap-5">
                <Image src={consoles} alt='image'></Image>
                <p className='p2-paragraph'>Consoles</p>
              </div>
            </div>
          </div>
          <div className='w-[100%] border-t border-t-white pt-[35px]'>
            <p className='n1-note'><sup>1</sup>Disclaimer: Compatibility may vary across different devices and operating systems.</p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}

export default index

// checkout
// my orders