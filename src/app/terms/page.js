import PageSchema from "@/app/components/PageSchema";
import { Reveal } from "../components/Motion";
import { MARKETS } from "@/config/markets";
import { getMarket, pageMetadata } from "@/lib/seo";

export function generateMetadata() {
  return pageMetadata("/terms");
}

export default async function TermsOfService() {
    const market = await getMarket();
    const { telephone, phoneLabel } = MARKETS[market];
    return (
        <article className="legal shell section">
            <PageSchema path="/terms" />
            <Reveal><h1>
                Terms of Service
            </h1></Reveal>
            <p className="effective">
                December 2026
            </p>

            <div className="legal-body">
                <Reveal as="section">
                    <h2>1. Acceptance of Terms</h2>
                    <p>
                        By accessing or using the website and services provided by Weblery (the "Company," "we," "us," or "our"), you agree to comply with and be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our services or website.
                    </p>
                </Reveal>

                <Reveal as="section">
                    <h2>2. Services Provided</h2>
                    <p>
                        Weblery provides website design, development, search optimization and WhatsApp automation. The specific scope, timelines, deliverables, and fees for any project will be outlined in a separate, written proposal or statement of work signed by both parties.
                    </p>
                </Reveal>

                <Reveal as="section">
                    <h2>3. Client Responsibilities</h2>
                    <p>
                        To ensure the timely and successful delivery of our services, you agree to:
                    </p>
                    <ul className="list-disc pl-5 mt-2 space-y-2">
                        <li>Provide necessary assets, logins, and information promptly.</li>
                        <li>Review deliverables and provide feedback within the agreed-upon timeframe.</li>
                        <li>Ensure that any materials (text, images, branding) you provide do not infringe on the intellectual property rights of third parties.</li>
                    </ul>
                </Reveal>

                <Reveal as="section">
                    <h2>4. Intellectual Property</h2>
                    <p>
                        Upon final payment, the client owns the copyright to the final deliverable (e.g., website or custom application). However, Weblery reserves the right to display the completed work in our portfolio, website, and marketing materials unless a specific Non-Disclosure Agreement (NDA) is signed prior to the commencement of the project.
                    </p>
                </Reveal>

                <Reveal as="section">
                    <h2>5. Payment Terms</h2>
                    <p>
                        Payments for services must be made in accordance with the schedule specified in the project proposal. A non-refundable deposit may be required before work begins. We reserve the right to suspend or terminate services if invoices remain unpaid past the due date.
                    </p>
                </Reveal>

                <Reveal as="section">
                    <h2>6. Limitation of Liability</h2>
                    <p>
                        To the fullest extent permitted by law, Weblery shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or business opportunities, arising out of or related to our services or your use of our website.
                    </p>
                </Reveal>

                <Reveal as="section">
                    <h2>7. Termination</h2>
                    <p>
                        Either party may terminate a service agreement with written notice if the other party breaches a material term of the agreement. Upon termination, the client is responsible for paying for all work completed up to the date of termination.
                    </p>
                </Reveal>

                <Reveal as="section">
                    <h2>8. Governing Law</h2>
                    <p>
                        These Terms of Service are governed by and construed in accordance with the laws of {market !== "ug" ? "the State of Delaware, United States" : "Uganda"}. Any disputes arising out of or related to these terms shall be subject to the exclusive jurisdiction of the courts located in {market !== "ug" ? "Delaware, United States" : "Kampala, Uganda"}.
                    </p>
                </Reveal>

                <Reveal as="section">
                    <h2>9. Contact Details</h2>
                    <p>
                        For any questions regarding these Terms of Service, please contact us at:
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
