import React from 'react'

const page = () => {
    return (
        <div className="h-[max-content] mt-[6rem] md:mt-[8rem] flex flex-col px-5 md:px-10 pb-24">
            <div className='md:w-[80%]'>
                <h1 className='heading_text'>Privacy Policy</h1>
                <p className='mt-2 2xl:text-lg'>Effective Date: 01/10/2025</p>
                <p className='block w-[90%] md:w-[60%] lg:w-[50%] mt-2 xl:mt-8 2xl:text-xl'>At Jarvis, we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, and safeguard your information when you interact with our website, products, and services.</p>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>1. Information We Collect</h2>
                    <p className='mt-2 2xl:text-lg'>We may collect the following types of information:</p>
                    <ul className='list-disc list-inside mt-2 2xl:text-lg'>
                        <li><span className='font-bold'>Personal Information</span>: Name, email address, phone number, company details, and any other information you provide when contacting us.</li>
                        <li><span className='font-bold'>Usage data</span>: Information about how you use our website and services, including IP address, browser type, pages visited, and time spent.</li>
                        <li><span className='font-bold'>Cookies & Tracking</span>: We use cookies and similar technologies to improve user experience and analyze website traffic.</li>
                    </ul>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>2. How We Use Your Information</h2>
                    <p className='mt-2 2xl:text-lg'>We use your information to:</p>
                    <ul className='list-disc list-inside mt-2 2xl:text-lg'>
                        <li>Provide and improve our AI products and services.</li>
                        <li>Respond to inquiries and support requests.</li>
                        <li>Personalize user experiences on our website.</li>
                        <li>Send important updates, newsletters, or promotional content (if you opt-in)</li>
                        <li>Ensure security and prevent fraudulent activities.</li>
                    </ul>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>3. Sharing Your Information</h2>
                    <p className='mt-2 2xl:text-lg'>We do not sell or rent your personal information. We may share data with:</p>
                    <ul className='list-disc list-inside mt-2 2xl:text-lg'>
                        <li>Trusted service providers who support our operations.</li>
                        <li>Legal authorities if required by law.</li>
                        <li>Partners, but only with your consent.</li>
                    </ul>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>4. Data Security</h2>
                    <p className='mt-2 2xl:text-lg'>We implement industry-standard security measures to protect your data from unauthorized access, disclosure, alteration, or destruction.</p>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>5. Your Rights</h2>
                    <p className='mt-2 2xl:text-lg'>You have the right to:</p>
                    <ul className='list-disc list-inside mt-2 2xl:text-lg'>
                        <li>Access, update, or delete your personal data.</li>
                        <li>Opt-out of marketing communications at any time.</li>
                        <li>Request clarification on how your data is processed.</li>
                    </ul>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>6. Third-Party Links</h2>
                    <p className='mt-2 2xl:text-lg'>Our website may contain links to third-party websites. We are not responsible for the privacy practices of those external sites.</p>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>7. Changes to This Policy</h2>
                    <p className='mt-2 2xl:text-lg'>We may update this Privacy Policy from time to time. Any changes will be posted here with an updated “Effective Date.”</p>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>8. Contact Us</h2>
                    <p className='mt-2 2xl:text-lg'>If you have any questions about this Privacy Policy or how your information is handled, please contact us at:</p>
                    <p className='mt-5'>Jarvis AI Studio</p>
                    <a href="" className='underline'>Email:jarvis@gmail.com</a>
                </div>
            </div>
        </div>
    )
}

export default page
