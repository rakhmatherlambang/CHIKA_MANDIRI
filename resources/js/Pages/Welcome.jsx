import { Head } from '@inertiajs/react';
import Navbar from '@/Components/Navbar';
import Hero from '@/Components/Landing/Hero';
import Services from '@/Components/Landing/Services';
import About from '@/Components/Landing/About';
import Testimonials from '@/Components/Landing/Testimonials';
import Contact from '@/Components/Landing/Contact';
import Footer from '@/Components/Footer';
import FloatingWhatsApp from '@/Components/FloatingWhatsApp';

export default function Welcome() {
    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 antialiased selection:bg-blue-100 selection:text-blue-900">
            <Head>
                <title>Chika Mandiri - Jasa Sedot WC & Saluran Mampet JABODETABEK</title>
                <meta name="description" content="Jasa Sedot WC Profesional Chika Mandiri. Melayani sedot septic tank, pelancaran saluran mampet, dan kuras limbah 24 jam di area JABODETABEK." />
            </Head>

            {/* Navigation */}
            <Navbar />

            {/* Main Content */}
            <main>
                <Hero />
                <Services />
                <About />
                <Testimonials />
                <Contact />
            </main>

            {/* Footer */}
            <Footer />

            {/* Floating Actions */}
            <FloatingWhatsApp />
        </div>
    );
}
