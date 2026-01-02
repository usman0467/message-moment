import parse from 'html-react-parser'

const termsAndCondition = [
    {
        heading: `1. Introduction`,
        paragraph: `Welcome to MessageMoment, a discreet chat service where correspondence between two or more parties occurs between known parties only. By using MessageMoment, you agree to be bound by these Terms and Conditions of Use (“T&Cs”). If you do not agree with these T&Cs, you should not use MessageMoment.`,
        bulletPoints: []
    },
    {
        heading: `2. Conditions of Use`,
        paragraph: `By using MessageMoment, you agree to the following conditions of use:`,
        bulletPoints: [
            'You will not use the platform for any illegal or unauthorized purpose.',
            'You will not violate any laws in your jurisdiction.',
            'You will not infringe upon the rights of others, including but not limited to, the right to privacy and intellectual property rights.',
            'You will not use the platform in any manner that could damage, disable, overburden, or impair the platform.',
            'You will not abuse or harm others in any manner through the use of the platform.',
            'You represent and warrant that you are at least 16 years of age. If you are under 16 years of age, you may not use this platform without the express consent and supervision of a parent or legal guardian. By using this platform, you acknowledge and agree that you are solely responsible for complying with any and all laws and regulations applicable to you, including any age restrictions or other eligibility criteria.'
        ]
    },
    {
        heading: `3. Responsibility to Retain Information`,
        paragraph: `It is the responsibility of the user to capture or save any information they wish to retain as the platform is provided on an "as is" and "as available" basis.`,
        bulletPoints: []
    },
    {
        heading: `4. Disclaimer of Warranties`,
        paragraph: `MessageMoment provides its platform on an “as is” and “as available” basis and makes no representations or warranties of any kind, express or implied, as to the operation of the platform or the information, content or materials included on the platform.`,
        bulletPoints: []
    },
    {
        heading: `5. Indemnification`,
        paragraph: `You agree to indemnify, defend and hold harmless MessageMoment, its directors, officers, employees, agents, licensors, suppliers, and any third-party information providers to the service from and against all losses, expenses, damages, and costs, including reasonable attorneys’ fees, resulting from any violation of these T&Cs or any activity related to your use of the platform.`,
        bulletPoints: []
    },
    {
        heading: `6. Termination of Use`,
        paragraph: `MessageMoment reserves the right to terminate or restrict your use of the platform at any time, with or without notice, for any or no reason, and without liability to you.`,
        bulletPoints: []
    },
    {
        heading: `7. Amendments to these T&Cs`,
        paragraph: `MessageMoment reserves the right to update these T&Cs at any time and will notify users of any changes through the platform.`,
        bulletPoints: []
    },
    {
        heading: `8. Governing Law`,
        paragraph: `These Terms and Conditions of Use (“T&Cs”) shall be governed by and construed in accordance with the laws of the jurisdiction in which you reside. Any dispute arising out of or in connection with these T&Cs or the use of MessageMoment shall be resolved exclusively through the courts of the jurisdiction in which you reside.`,
        bulletPoints: []
    },
    {
        heading: `9. Entire Agreement`,
        paragraph: parse(`These T&Cs, together with the <Link> <a href='/privacy-policy' className='text-[#494AF8]'>Privacy Policy</a> </Link>, constitute the entire agreement between you and MessageMoment relating to the use of the platform. If any provision of these T&Cs is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.`),
        bulletPoints: []
    },
    {
        heading: `10. Contact Us`,
        paragraph: parse(`If you have any questions regarding these Terms and Conditions of Use, please <Link> <a href='/contact' className='text-[#494AF8]'>Contact Us</a> </Link>`),
        bulletPoints: []
    },
]

export default termsAndCondition