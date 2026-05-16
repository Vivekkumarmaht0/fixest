import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="space-y-6">
            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">1. Introduction</h3>
                <p>
                    Welcome to Fixest Repair ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice or our practices with regard to your personal information, please contact us at support@fixest.in.
                </p>
            </section>
            
            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">2. Information We Collect</h3>
                <p className="mb-2">We collect personal information that you voluntarily provide to us when you express an interest in obtaining information about us or our products and Services, when you participate in activities on the Website or otherwise when you contact us.</p>
                <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Personal Details:</strong> Name, phone number, and residential address for service delivery.</li>
                    <li><strong>Device Information:</strong> Details regarding the electronic device provided for repair to assist in diagnosing and fixing issues.</li>
                    <li><strong>Service & Warranty Records:</strong> Generated Service IDs, warranty tiers selected, and repair history.</li>
                    <li><strong>Digital Consent & Signatures:</strong> Digital signatures provided during the device pickup process for workshop repairs.</li>
                    <li><strong>Payment Data:</strong> We may collect data necessary to process your payment if you make purchases.</li>
                </ul>
            </section>

            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">3. How We Use Your Information</h3>
                <p className="mb-2">We use personal information collected via our Website for a variety of business purposes described below:</p>
                <ul className="list-disc pl-5 space-y-1">
                    <li>To facilitate doorstep and workshop repair services, including device pickup scheduling.</li>
                    <li>To send automated service updates, digital receipts, and invoices via WhatsApp and email.</li>
                    <li>To manage and track your device's warranty status and coverage.</li>
                    <li>To request feedback and to contact you about your use of our Website.</li>
                    <li>To enforce our terms, conditions, and policies for business purposes, legal reasons, and contractual obligations.</li>
                </ul>
            </section>

            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">4. Will Your Information be Shared with anyone?</h3>
                <p>
                    We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. Our technicians receive your address and contact details solely to deliver the requested service at your location. We may also use secure third-party services for sending automated WhatsApp messages and generating PDF receipts.
                </p>
            </section>

            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">5. Data Retention & Security</h3>
                <p>
                    We will only keep your personal information for as long as it is necessary for the purposes set out in this privacy notice, unless a longer retention period is required or permitted by law. We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process.
                </p>
            </section>

            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">6. Contact Us</h3>
                <p>
                    If you have questions or comments about this notice, you may email us at support@fixest.in or by post to:
                    <br/><br/>
                    Fixest Repair<br/>
                    Hari Om Tower, Ranchi<br/>
                    Jharkhand, India — 834001
                </p>
            </section>
        </div>
    );
};

export default PrivacyPolicy;
