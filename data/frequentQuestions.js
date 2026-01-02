import parse from 'html-react-parser'

const frequentQuestions = [
    {
        question: 'What is MessageMoment?',
        answer: `MessageMoment is a discreet chat service that enables known parties to communicate with each other through a unique chat link.`,
    },
    {
        question: 'How do I use MessageMoment?',
        answer: `To use MessageMoment, simply open the chat link in your default or favorite browser. No account registration is necessary. The user will enter the chat session and gain visibility of the conversation only once they have entered their handle and token password (if applicable).`,
    },
    {
        question: 'What is meant by "Secure"?',
        answer: `You can choose to make a chat session secure. This means that you will not only share the auto-generated unique chat link, but you will also share the auto-generated token password assigned for that chat session.`,
    },
    {
        question: 'How do I share the chat details with others?',
        answer: `You can choose to use any other communications service to share and socialize the chat link with another party. This could be SMS, Email, a messaging service etc. We have provided you with a copy function allowing you to easily copy the unique chat link as well as the token password (if applicable).`,
    },
    {
        question: 'Can I use MessageMoment on my mobile device?',
        answer: `Yes, MessageMoment has a mobile responsive design, so you can use the chat link on your mobile device through your default or favorite browser. There is no need for a native app.`,
    },
    {
        question: 'Is there a limit to the number of users in a chat?',
        answer: `Yes, there is currently a limit of 10 users that can participate in a chat session.`,
    },
    {
        question: 'Can I change my handle after it has been set?',
        answer: `No, once you set your handle, you cannot change it. MessageMoment is typically used for chat conversations between known parties and so expectations should be set amongst the party of users when sharing the chat link with them, as to what to expect. Further, you can choose to validate who you are speaking with through your own screening questions once you arrive at the chat, if you feel compelled to.`,
    },
    {
        question: 'How long will my chat data be available?',
        answer: `Chat data will be available for as long as the chat link remains active however this is subject to the Message Expiry time which will determine the length of time in which each user’s entered message will appear until it is no longer visible to anyone in the chat session. The Message Expiry time is set once by one user and applies to all users. Once it is set, it will appear inactive (grayed out) for all users indicating it has been set and what it has been set to. It cannot be changed for the remainder of chat session. It is the responsibility of the users to capture or save any information they want to retain, as the platform is provided on an "as is" and "as available" basis. Whilst not essential, for additional peace of mind, consider launching your browser in its private mode. This way, your visit to our site will not be recorded in your browser history.`,
    },
    {
        question: 'What if I or someone else accidently sets the wrong Message Expiry time?',
        answer: `Once the Message Expiry time is set, it cannot be changed. In order to reset it, a new chat session needs to be established and the old chat link/session will be disregarded. By default, the Message Expiry time is set to 10 seconds however it can range from 3 second up to 5 minutes. Anyone that arrives at the chat session can choose to set it if.`,
    },
    {
        question: 'Is my data safe with MessageMoment?',
        answer: `MessageMoment takes the privacy of its users seriously and has implemented appropriate security measures to protect user data. However, users are responsible for ensuring that they do not share any sensitive or personal information through the chat service.`,
    },
    {
        question: 'Can I use MessageMoment for commercial purpose?',
        answer: `MessageMoment is intended for personal use only and typically by known parties. Any commercial use is strictly prohibited.`,
    },
    {
        question: 'Can I use MessageMoment to harm or abuse others?',
        answer: `No, the use of MessageMoment for any harmful or abusive purposes is strictly prohibited. Users must abide by the Terms of Use and utilize the chat service in a responsible and respectful manner. It is not allowed to use the platform for any illegal or unauthorized purpose, violate any laws in your jurisdiction, infringe upon the rights of others, including but not limited to, the right to privacy and intellectual property rights, or use the platform in any manner that could damage, disable, overburden, or impair the platform.`,
    },
    {
        question: 'Can my access to MessageMoment be terminated?',
        answer: `MessageMoment reserves the right to terminate or restrict your use of the platform at any time, with or without notice, for any or no reason, and without liability to you.`,
    },
    {
        question: 'Who can I contact if I have any questions, concerns or feedback about MessageMoment?',
        answer: parse(`You can <Link> <a href='/contact' className='text-[#494AF8]'>Contact Us</a> </Link> to get in touch.`),
    },
]

export default frequentQuestions