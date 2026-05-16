import React from 'react';

const TermsOfService = () => {
    return (
        <div className="space-y-6">
            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">1. Agreement to Terms</h3>
                <p>
                    These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and Fixest Repair ("we," "us," or "our"), concerning your access to and use of our doorstep and workshop electronics repair services, device pickup services, and the associated website. By accessing or using our services, you agree that you have read, understood, and agreed to be bound by all of these Terms of Service.
                </p>
            </section>

            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">2. Service Provision</h3>
                <p className="mb-2">We provide doorstep and workshop repair services for mobile phones, laptops, and other electronic devices.</p>
                <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Estimates:</strong> Initial quotes are estimates based on the problem described. The final cost may change upon physical inspection by our technician.</li>
                    <li><strong>Device Pickup:</strong> For workshop repairs, we offer device pickup services. A digital Device Pickup Consent Form must be signed before handing over your device.</li>
                    <li><strong>Data Loss:</strong> While we take utmost care, we are not responsible for any data loss during the repair process. We highly recommend backing up your device before handing it over for repair.</li>
                    <li><strong>Refusal of Service:</strong> We reserve the right to refuse service if the device is deemed unrepairable or if there is a risk of harm to our technicians.</li>
                </ul>
            </section>

            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">3. Warranties and Guarantees</h3>
                <p className="mb-2">
                    We provide a warranty on the parts replaced and the labor performed during our repair services. Your warranty is tied to a unique Service ID provided upon booking.
                </p>
                <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Warranty Tiers:</strong> We offer Standard (Free), Extended, and Total Protection warranty tiers. The coverage period and maximum claims depend on the selected tier.</li>
                    <li><strong>Extensions:</strong> Customers can upgrade their coverage by entering their Service ID on our booking page.</li>
                    <li><strong>Exclusions:</strong> Warranties do not cover subsequent accidental damage, liquid damage, software issues, or issues unrelated to the original repair.</li>
                </ul>
            </section>

            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">4. Payments</h3>
                <p>
                    Payment is due upon completion of the repair service. We accept various forms of payment as indicated by our technician or on our website. If a diagnosis is performed but you choose not to proceed with the repair, a nominal visitation/diagnostic fee may apply.
                </p>
            </section>

            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">5. Communications</h3>
                <p>
                    By providing your phone number, you consent to receive automated WhatsApp messages, SMS, and emails from us regarding your service status, including booking confirmations, technician arrival updates, and digital PDF receipts.
                </p>
            </section>

            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">6. Service Visit & Diagnosis Policy</h3>
                <p className="mb-2">By booking a service with Fixest, you agree to the following:</p>
                <ul className="list-disc pl-5 space-y-1">
                    <li>A visit fee will be charged once the technician reaches your location.</li>
                    <li>A diagnosis/inspection fee will be applicable after the technician evaluates the device.</li>
                    <li>These charges are applicable regardless of whether the customer proceeds with the repair.</li>
                    <li>If the customer agrees to proceed with the repair, the diagnosis fee may be adjusted in the final service cost.</li>
                    <li>The final repair cost will always be communicated and approved by the customer before any work is performed.</li>
                    <li>Customers are requested to confirm their availability before booking to avoid unnecessary charges.</li>
                </ul>
            </section>

            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">7. User Representations</h3>
                <p>
                    By using our Services, you represent and warrant that: (1) all registration and device information you submit will be true, accurate, current, and complete; (2) you own the device being handed over for repair; and (3) you will not use our Services for any illegal or unauthorized purpose.
                </p>
            </section>
            
            <section>
                <h3 className="text-xl font-bold text-gray-900 mb-3">8. Modifications and Interruptions</h3>
                <p>
                    We reserve the right to change, modify, or remove the contents of the Website or our service offerings at any time or for any reason at our sole discretion without notice. We will not be liable to you or any third party for any modification, price change, suspension, or discontinuance of the Services.
                </p>
            </section>

            
        </div>
    );
};

export default TermsOfService;
