import parse from 'html-react-parser'

const policies = [
    {
        heading: '1. Introduction',
        paragraph: 'Welcome to MessageMoment, a discreet chat service where correspondence between two or more parties occurs between known parties only. This Privacy Policy sets out the manner in which MessageMoment collects, stores, uses, and protects the information provided by its users.'
    },
    {
        heading: '2. Information Collection and Use',
        paragraph: 'MessageMoment collects certain meta data when you use our platform however, we do not collect any personally identifiable information.'
    },
    {
        heading: '3. Data Storage and Protection',
        paragraph: 'MessageMoment takes the security of user data very seriously and has implemented appropriate technical and organizational measures to protect user data against unauthorized access, alteration, disclosure, or destruction.'
    },
    {
        heading: '4. Disclosure of Information',
        paragraph: 'MessageMoment will not sell, trade, or otherwise transfer your personal information to any third party except as required by law.'
    },
    {
        heading: '5. Amendments to this Privacy Policy',
        paragraph: 'MessageMoment reserves the right to update this Privacy Policy at any time and will notify users of any changes through the platform.'
    },
    {
        heading: '6. Contact Us',
        paragraph: parse(`If you have any questions regarding this Privacy Policy, please <Link> <a href='/contact' className='text-[#494AF8]'>Contact Us</a></Link>.`)
    },
]

export default policies