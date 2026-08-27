import React from 'react'

const TermsOfServicePage = () => {
    return (
        <div className='h-[max-content] mt-[6rem] md:mt-[8rem] flex flex-col px-5 md:px-10 pb-24'>
            <div className='md:w-[80%]'>
                <h1 className='heading_text'>Terms of Service</h1>
                <p className='mt-2 2xl:text-lg'>Effective Date: 01/10/2025</p>
                <p className='block w-[90%] md:w-[60%] lg:w-[50%] mt-2 xl:mt-8 2xl:text-xl'>Welcome to Jarvis AI Studio (“Jarvis,” “we,” “our,” or “us”). By accessing or using our website, products, or services, you agree to these Terms of Service. Please read them carefully.</p>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>1. Use of Services</h2>
                    <ul className='list-disc list-inside mt-2 2xl:text-lg'>
                        <li>You must be at least 18 years old (or the age of majority in your jurisdiction) to use our services.</li>
                        <li>You agree to use our services only for lawful purposes and in compliance with all applicable laws.</li>
                        <li>You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.</li>
                    </ul>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>2. Intellectual Property</h2>
                    <ul className='list-disc list-inside mt-2 2xl:text-lg'>
                        <li>All content, code, designs, and materials provided by Jarvis are owned by or licensed to us and protected under intellectual property laws.</li>
                        <li>You may not copy, modify, distribute, or exploit any part of our services without our prior written consent.</li>
                    </ul>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>3. User Content</h2>
                    <p className='mt-2 2xl:text-lg'>If you share feedback, data, or content with us, you grant Jarvis a non-exclusive, worldwide, royalty-free license to use it for the purpose of improving our services.
                        You are responsible for ensuring that any content you provide does not infringe the rights of third parties.</p>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>4. Third-Party Services</h2>
                    <p className='mt-2 2xl:text-lg'>Our services may integrate with or link to third-party platforms. Jarvis is not responsible for the availability, accuracy, or practices of these third parties.</p>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>5. Disclaimers</h2>
                    <p className='mt-2 2xl:text-lg'>Our services are provided “as is” and “as available” without warranties of any kind.
                    </p>
                    <p className='mt-2 2xl:text-lg'>Jarvis does not guarantee uninterrupted service, error-free operation, or specific results from using our products.
                    </p>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>6. Limitation of Liability</h2>
                    <p className='mt-2 2xl:text-lg'>To the maximum extent permitted by law, Jarvis shall not be liable for any indirect, incidental, or consequential damages arising from your use of our services. Our total liability will not exceed the amount you paid us (if any) for using the service in the last 12 months.</p>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>7. Termination</h2>
                    <p className='mt-2 2xl:text-lg'>We reserve the right to suspend or terminate your access to our services at any time if you violate these Terms or engage in unlawful activity.</p>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>8. Changes to Terms</h2>
                    <p className='mt-2 2xl:text-lg'>We may update these Terms from time to time. Changes will be posted here with an updated “Effective Date.” Your continued use of our services means you accept the revised Terms.</p>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>9. Governing Law</h2>
                    <p className='mt-2 2xl:text-lg'>These Terms are governed by and construed under the laws of your country. Any disputes shall be resolved in the courts of your country.</p>
                </div>
                <div className='mt-8'>
                    <h2 className='text-[clamp(1.75rem,3vw,36px)]'>10. Contact Us</h2>
                    <p className='mt-2 2xl:text-lg'>If you have any questions about this Privacy Policy or how your information is handled, please contact us at:</p>
                    <p className='mt-5'>Jarvis AI Studio</p>
                    <a href="" className='underline'>Email:jarvis@gmail.com</a>
                </div>
            </div>
        </div>
    )
}

export default TermsOfServicePage;
