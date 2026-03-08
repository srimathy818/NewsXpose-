export default function TermsOfService() {
    return (
        <div className="container-custom spacing-section animate-fade-in">
            <div className="mb-16 text-center border-b border-neutral-200 pb-12">
                <h1 className="hero-title mb-6 max-w-4xl mx-auto">
                    Terms of <span className="text-gradient">Service</span>
                </h1>
                <p className="hero-subtitle max-w-2xl mx-auto font-serif text-neutral-600">
                    Please read these terms carefully before using our service.
                </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-12 text-neutral-700 leading-relaxed">
                <section>
                    <h2 className="text-2xl font-bold text-neutral-900 mb-4">1. Acceptance of Terms</h2>
                    <p>
                        By accessing or using our websites or services, you agree to these Terms. If you do not agree, do not use the service.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-neutral-900 mb-4">2. Description of Service</h2>
                    <p>
                        NewsXpose provides automated news verification and transparency tools. You understand that our service attempts to verify news but may not be 100% accurate.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-neutral-900 mb-4">3. User Conduct</h2>
                    <p>
                        You agree not to use the service for any unlawful purpose or in any way that interrupts, damages, or impairs the service.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-neutral-900 mb-4">4. Intellectual Property</h2>
                    <p>
                        The service and its original content, features, and functionality are owned by NewsXpose and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-neutral-900 mb-4">5. Disclaimer</h2>
                    <p>
                        The service is provided on an "AS IS" and "AS AVAILABLE" basis. We disclaim all warranties of any kind, whether express or implied.
                    </p>
                </section>
            </div>
            <div className="text-center max-w-2xl mx-auto py-16 mt-12 border-t border-neutral-200">
                <p className="text-neutral-400 text-[10px] font-bold uppercase tracking-[0.3em]">
                    NewsXpose Compliance
                </p>
            </div>
        </div>
    );
}
