import PageSchema from "@/app/components/PageSchema";
import { Reveal } from "../components/Motion";
import { MARKETS } from "@/config/markets";
import { getMarket, pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata("/privacy");
}

export default async function PrivacyPolicy() {
    const market = await getMarket();
    const { telephone, phoneLabel } = MARKETS[market];
    return (
        <article className="legal shell section">
            <PageSchema path="/privacy" />
            <Reveal><h1>
                Privacy Policy
            </h1></Reveal>
            <p className="effective">
                December 2026
            </p>

            <div className="legal-body">
                <Reveal as="section">
                    <h2>1. Introduction</h2>
                    <p>
                        Welcome to Weblery. We respect your privacy and are committed to protecting your personal data. This privacy policy explains how we collect, use, disclose, and safeguard your information when you visit our website or engage our services as a digital agency.
                    </p>
                </Reveal>

                <Reveal as="section">
                    <h2>2. Information We Collect</h2>
                    <p className="mb-2">We may collect non-personal and personal information, including but not limited to:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Personal Data:</strong> Name, email address, phone number, and any other details you choose to provide when inquiring about our services via contact forms or direct communication.</li>
                        <li><strong>Usage Data:</strong> Information automatically collected about your interaction with our website, such as IP addresses, browser types, device information, and site navigation patterns.</li>
                    </ul>
                </Reveal>

                <Reveal as="section">
                    <h2>3. How We Use Your Information</h2>
                    <p className="mb-2">We process your data for the following purposes:</p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li>To provide, maintain, and execute our website design and WhatsApp automation services.</li>
                        <li>To communicate with you regarding your inquiries, proposals, or ongoing projects.</li>
                        <li>To understand and analyze how visitors interact with the website to optimize user experience and performance.</li>
                    </ul>
                </Reveal>

                <Reveal as="section">
                    <h2>4. Data Protection & Security</h2>
                    <p>
                        We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that no data transmission over the Internet can be guaranteed as entirely secure.
                    </p>
                </Reveal>

                <Reveal as="section">
                    <h2>5. Third-Party Services</h2>
                    <p>
                        We may share your data with trusted third-party service providers who assist us in operating our website, managing analytics, and conducting our business. Project briefs sent through the form are forwarded to our team using Telegram. If you choose WhatsApp or email, the corresponding service handles your message.
                    </p>
                </Reveal>

                <Reveal as="section">
                    <h2>6. Your Rights</h2>
                    <p>
                        Depending on your jurisdiction, you may have the right to request access to, correction of, or deletion of your personal data held by Weblery. If you wish to exercise any of these rights, please reach out to us using the contact information provided below.
                    </p>
                </Reveal>

                <Reveal as="section">
                    <h2>7. Updates to This Policy</h2>
                    <p>
                        We reserve the right to modify this Privacy Policy at any time. The updated version will be indicated by a revised "Effective Date" at the top of this page. We encourage you to review this policy periodically to stay informed about how we are protecting your information.
                    </p>
                </Reveal>

                <Reveal as="section">
                    <h2>8. Contact Us</h2>
                    <p>
                        If you have any questions or concerns about this Privacy Policy or our data processing practices, please contact us at:
                    </p>
                    <div className="contact-details">
                        <p>Weblery · Kampala, Uganda</p>
                        <p className="mt-2">Email <a href="mailto:hello@weblery.com" className="underline">hello@weblery.com</a></p>
                        <p>Phone <a href={`tel:${telephone}`} className="underline">{phoneLabel}</a></p>
                    </div>
                </Reveal>
            </div>
        </article>
    );
}
