import { Link } from 'react-router-dom';


import { useEffect, useState } from 'react';
import ReviewsSection from '@/components/ReviewsSection';
import InternalLinks from '@/components/InternalLinks';

export default function Shop() {
    useEffect(() => {
        document.title = 'Order bActivate | Veterinary Diagnostic for Problem Mares';
        document.querySelector('meta[name="description"]')?.setAttribute('content', 'Order bActivate for use in problem mares. Available through veterinary suppliers across Europe and Australia. One vial per activation cycle.');

        // Product schema
        const existing = document.getElementById('product-schema');
        if (!existing) {
            const script = document.createElement('script');
            script.id = 'product-schema';
            script.type = 'application/ld+json';
            script.text = JSON.stringify({
                "@context": "https://schema.org/",
                "@type": "Product",
                "name": "bActivate",
                "alternateName": ["B-Activate", "b-Activate"],
                "sameAs": "https://www.wikidata.org/wiki/Q142116479",
                "description": "Veterinary diagnostic growth medium for problem mares. Reveals dormant Streptococcus equi subspecies zooepidemicus infections so the veterinarian can diagnose accurately and treat with targeted antibiotics. 83% pregnancy rate in a clinical study at Hagyard Equine Medical Institute.",
                "url": "https://bactivate.eu/shop",
                "image": "https://bactivate.eu/images/bactivate-vial-1024.webp",
                "brand": {
                    "@type": "Brand",
                    "name": "Bojesen & Petersen Biotech ApS"
                },
                "manufacturer": {
                    "@type": "Organization",
                    "name": "Bojesen & Petersen Biotech ApS",
                    "url": "https://bactivate.eu"
                },
                "offers": {
                    "@type": "Offer",
                    "url": "https://bactivate.eu/shop",
                    "price": "229",
                    "priceCurrency": "EUR",
                    "availability": "https://schema.org/InStock",
                    "itemCondition": "https://schema.org/NewCondition",
                    "priceValidUntil": new Date(Date.now() + 365 * 864e5).toISOString().slice(0, 10),
                    "seller": {
                        "@type": "Organization",
                        "name": "Bojesen & Petersen Biotech ApS",
                        "url": "https://bactivate.eu"
                    }
                },
                "sku": "bactivate-1-vial"
            });
            document.head.appendChild(script);
        }
        return () => {
            document.getElementById('product-schema')?.remove();
        };
    }, []);

    // Ecwid is heavy (store script, Stripe, gtag): about 12 s to the product on a mobile in PageSpeed
    // (2026-10-13). The prerendered preview below shows the product and price at once; the store script
    // loads when the browser is idle after page load, or at the first interaction, whichever comes first.
    const [storeReady, setStoreReady] = useState(false);

    useEffect(() => {
        let started = false;
        const initEcwid = () => {
            // @ts-ignore
            if (window.xProductBrowser) {
                // @ts-ignore
                window.xProductBrowser(
                    "categoriesPerRow=3",
                    "views=grid(20,3) list(60) table(60)",
                    "categoryView=grid",
                    "searchView=list",
                    "defaultProductId=815977402",
                    "defaultSlug=bactivate-1-vial",
                    "id=my-store-130367502"
                );
            }
            // @ts-ignore
            const Ecwid = window.Ecwid;
            if (!Ecwid) return;
            Ecwid.OnPageLoaded.add(() => setStoreReady(true));
            // Google Customer Reviews survey opt-in after an order. platform.js is only fetched then,
            // not on every visit.
            Ecwid.OnOrderPlaced.add(function (order: any) {
                const deliveryDate = new Date();
                deliveryDate.setDate(deliveryDate.getDate() + 7);
                const render = () => {
                    // @ts-ignore
                    window.gapi.load('surveyoptin', function () {
                        // @ts-ignore
                        window.gapi.surveyoptin.render({
                            "merchant_id": 5744487013,
                            "order_id": String(order.orderNumber),
                            "email": order.email,
                            "delivery_country": order.shippingPerson.countryCode,
                            "estimated_delivery_date": deliveryDate.toISOString().split('T')[0]
                        });
                    });
                };
                // @ts-ignore
                if (window.gapi) { render(); return; }
                const g = document.createElement('script');
                g.id = 'google-customer-reviews-script';
                g.src = 'https://apis.google.com/js/platform.js';
                g.async = true;
                g.onload = render;
                document.head.appendChild(g);
            });
        };

        const start = () => {
            if (started) return;
            started = true;
            events.forEach((e) => window.removeEventListener(e, start));
            if (document.getElementById('ecwid-script')) {
                // Script already loaded (client navigation): reinitialise the widget in the new div
                initEcwid();
                return;
            }
            const script = document.createElement('script');
            script.id = 'ecwid-script';
            script.type = 'text/javascript';
            script.charset = 'utf-8';
            script.async = true;
            script.src = 'https://app.business.shop/script.js?130367502&data_platform=code&data_date=2024-04-09';
            script.onload = initEcwid;
            // Append to body, not to the store div (which React recreates on navigation)
            document.body.appendChild(script);
        };

        const events = ['pointerdown', 'touchstart', 'keydown', 'scroll'];
        events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
        const idle = () => {
            // @ts-ignore
            if (window.requestIdleCallback) window.requestIdleCallback(start, { timeout: 1500 });
            else setTimeout(start, 1200);
        };
        if (document.readyState === 'complete') idle();
        else window.addEventListener('load', idle, { once: true });

        return () => {
            events.forEach((e) => window.removeEventListener(e, start));
            window.removeEventListener('load', idle);
        };
    }, []);

    return (
        <main>
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl font-bold mb-2">Buy bActivate for Problem Mares</h1>
                    <p className="text-gray-600 mb-8">Order bActivate online, €229 per vial. A veterinary diagnostic aid for detecting dormant <em>Streptococcus zooepidemicus</em> infections in problem mares and non-pregnant mares. We ship to most of the world, from the most suitable location among our facilities in Denmark, the USA, and Australia.</p>
                    <div className="relative min-h-[500px]">
                        <div id="my-store-130367502"></div>
                        {!storeReady && (
                            <div className="absolute inset-x-0 top-0 flex flex-col sm:flex-row gap-6 items-center sm:items-start bg-white" aria-live="polite">
                                <img src="/images/bactivate-vial-400.webp" width={400} height={400} alt="bActivate vial and box, 10 ml"
                                    className="w-full max-w-[360px] h-auto rounded" {...{ fetchpriority: 'high' }} />
                                <div className="pt-2">
                                    <p className="text-xl font-bold mb-1">bActivate, 1 vial</p>
                                    <p className="text-lg mb-4">€229 per vial</p>
                                    <p className="text-sm text-gray-600">Loading the shop…</p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mt-12 mb-4">
                        <div className="bg-gray-50 p-6 rounded">
                            <h2 className="text-lg font-bold mb-3">What you get</h2>
                            <p className="text-gray-600 text-sm">One 10 ml vial of bActivate, the growth medium for <Link to="/activation-culture">activation culture</Link>. One vial is one activation cycle for one mare. Your veterinarian instils it into the uterus during early oestrus; 48 hours later a standard culture shows what was hiding, and the veterinarian can treat it with targeted antibiotics.</p>
                        </div>
                        <div className="bg-gray-50 p-6 rounded">
                            <h2 className="text-lg font-bold mb-3">How ordering works</h2>
                            <p className="text-gray-600 text-sm">Order online above, and we ship from Copenhagen to addresses across Europe. bActivate is a prescription veterinary product: plan the activation cycle with your veterinarian, ideally one cycle before the intended breeding cycle. Questions first? <a href="/contact" className="text-primary underline">Contact us</a>.</p>
                        </div>
                        <div className="bg-gray-50 p-6 rounded">
                            <h2 className="text-lg font-bold mb-3">Prefer a local supplier?</h2>
                            <p className="text-gray-600 text-sm">bActivate is also available through veterinary distributors in the UK, Netherlands, Denmark, Australia and more. <a href="/our-distributors" className="text-primary underline">Find your distributor</a>. Clinics and studs ordering larger quantities can <a href="/contact" className="text-primary underline">write to us directly</a>.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* WhatsApp CTA, shop page only */}
            <section style={{ background: '#f0fdf4', borderTop: '1px solid #bbf7d0', borderBottom: '1px solid #bbf7d0', padding: '2rem 1rem', textAlign: 'center' }}>
                <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <p style={{ fontWeight: 700, fontSize: '1.1rem', color: '#1a1a1a', marginBottom: '0.4rem' }}>
                        Have questions before ordering?
                    </p>
                    <p style={{ color: '#555', fontSize: '0.92rem', marginBottom: '1.25rem', lineHeight: 1.6 }}>
                        Chat with us directly on WhatsApp, we typically reply within a few hours.
                    </p>
                    <a
                        href="https://wa.me/4523991004?text=Hi!%20I%20have%20a%20question%20about%20bActivate%20before%20ordering..."
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#25D366', color: 'white', fontWeight: 700, fontSize: '0.95rem', padding: '0.75rem 1.75rem', borderRadius: '50px', textDecoration: 'none', boxShadow: '0 2px 12px rgba(37,211,102,0.35)' }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                        Chat on WhatsApp
                    </a>
                </div>
            </section>

            <InternalLinks links={[
                { to: '/blog/saving-time-and-money-with-bactivate-a-smarter-approach-to-endometritis-in-mares', label: 'What a lost season costs', description: 'The economics of testing a problem mare before breeding again' },
                { to: '/how-to-use', label: 'How to use bActivate', description: 'The veterinary protocol, step by step' },
                { to: '/our-distributors', label: 'Find a distributor', description: 'Order through your local veterinary supplier' },
            ]} />

            <ReviewsSection />

        </main>
    );
}
