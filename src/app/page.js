'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Menu,
    X,
    Users,
    Phone,
    MapPin,
    Target,
    Eye
} from '@/app/components/icons.js'
import logo from '@/public/logo.svg';
import WhiteLogo from '@/public/logo-w.svg';

export default function CentrisLanding() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [openFaq, setOpenFaq] = useState(null);

    const carouselImages = [
        { id: 1, url: "/landing/team-collaboration.jpeg", alt: "Team collaboration" },
        { id: 2, url: "/landing/innovation-workspace.jpeg", alt: "Innovation workspace" },
        { id: 3, url: "/landing/professional-growth.jpeg", alt: "Professional growth" },
        { id: 4, url: "/landing/technology-excellence.jpeg", alt: "Technology excellence" }
    ];

    const faqs = [
        {
            id: 1,
            category: '',
            question: 'Where are you located?',
            answer: 'We operate in Monterrey and Aguascalientes, with opportunities for on-site and remote roles depending on the position.',
        },
        {
            id: 2,
            category: 'Application',
            question: 'Do I need previous experience to apply?',
            answer: 'Not always. Some roles require experience, but many positions are open to candidates with strong communication skills and willingness to learn.',
        },
        {
            id: 3,
            category: '',
            question: 'Is the training paid?',
            answer: 'Yes, all training is paid from day one.',
        },
        {
            id: 4,
            category: '',
            question: 'How often do I get paid?',
            answer: 'We make weekly payments.',
        },
        {
            id: 5,
            category: 'Application',
            question: 'What documents do I need to apply?',
            answer: 'You will need basic official documents such as CURP and INE, along with a valid CV. Additional documents may be requested once you move forward in the process.',
        },
        {
            id: 6,
            category: '',
            question: 'What are the work schedules like?',
            answer: 'Schedules vary depending on the position. During the application process, you will be able to select the shifts that fit your availability.',
        },
        {
            id: 7,
            category: '',
            question: 'Are there growth opportunities?',
            answer: 'Yes. Career growth at Centris is based on performance, and we continuously promote internal talent to leadership roles.',
        },
        {
            id: 8,
            category: '',
            question: 'What benefits do you offer?',
            answer: 'Some of our main benefits include paid training, career growth opportunities, university agreements, weekly payments, and access to medical care (on-site and teleconsultation).',
        },
        {
            id: 9,
            category: 'Work Environment',
            question: 'Is there a dress code?',
            answer: 'No, we want you to feel comfortable at work.',
        },
        {
            id: 10,
            category: 'Work Environment',
            question: 'What is the work environment like?',
            answer: 'We pride ourselves on creating a supportive and relaxed environment where people feel like part of a community, not just a number.',
        }
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [carouselImages.length]);

    const scrollToSection = (sectionId) => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        setIsMobileMenuOpen(false);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    };

    return (
        <div className="min-h-screen bg-white">
            <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled
                ? 'bg-white shadow-lg backdrop-blur-md'
                : 'bg-transparent'
                }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex-shrink-0 flex items-center">
                            {isScrolled
                                ? <Image src={logo} alt="Centris" width={120} height={40} className="mr-2" />
                                : <Image src={WhiteLogo} alt="Centris" width={120} height={40} className="mr-2" />
                            }
                        </div>

                        {/* Desktop */}
                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-8">
                                <button
                                    onClick={() => scrollToSection('about')}
                                    className={`px-3 py-2 text-sm font-bold transition-colors duration-300 hover:scale-105 transform ${isScrolled
                                        ? 'text-gray-700 hover:text-blue-600'
                                        : 'text-white hover:text-blue-200'
                                        }`}
                                >
                                    About Us
                                </button>
                                <button
                                    onClick={() => scrollToSection('mission')}
                                    className={`px-3 py-2 text-sm font-bold transition-colors duration-300 hover:scale-105 transform ${isScrolled
                                        ? 'text-gray-700 hover:text-blue-600'
                                        : 'text-white hover:text-blue-200'
                                        }`}
                                >
                                    Our Mission
                                </button>
                                <button
                                    onClick={() => scrollToSection('vision')}
                                    className={`px-3 py-2 text-sm font-bold transition-colors duration-300 hover:scale-105 transform ${isScrolled
                                        ? 'text-gray-700 hover:text-blue-600'
                                        : 'text-white hover:text-blue-200'
                                        }`}
                                >
                                    Our Vision
                                </button>
                                <button
                                    onClick={() => scrollToSection('locations')}
                                    className={`px-3 py-2 text-sm font-bold transition-colors duration-300 hover:scale-105 transform ${isScrolled
                                        ? 'text-gray-700 hover:text-blue-600'
                                        : 'text-white hover:text-blue-200'
                                        }`}
                                >
                                    Locations
                                </button>
                                <button
                                    onClick={() => scrollToSection('faqs')}
                                    className={`px-3 py-2 text-sm font-bold transition-colors duration-300 hover:scale-105 transform ${isScrolled
                                        ? 'text-gray-700 hover:text-blue-600'
                                        : 'text-white hover:text-blue-200'
                                        }`}
                                >
                                    FAQs
                                </button>
                                <Link
                                    href="/register"
                                    className="bg-accent-500 hover:bg-accent-600 text-white px-6 py-2 rounded-full font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                                >
                                    Apply Now!
                                </Link>
                            </div>
                        </div>

                        {/* Mobile button */}
                        <div className="md:hidden">
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className={`p-2 rounded-md transition-colors duration-300 ${isScrolled ? 'text-gray-700' : 'text-white'
                                    }`}
                            >
                                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Nav */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-white border-t shadow-lg">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            <button
                                onClick={() => scrollToSection('about')}
                                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors duration-200 w-full text-left"
                            >
                                About Us
                            </button>
                            <button
                                onClick={() => scrollToSection('mission')}
                                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors duration-200 w-full text-left"
                            >
                                Our Mission
                            </button>
                            <button
                                onClick={() => scrollToSection('vision')}
                                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors duration-200 w-full text-left"
                            >
                                Our Vision
                            </button>
                            <button
                                onClick={() => scrollToSection('locations')}
                                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors duration-200 w-full text-left"
                            >
                                Locations
                            </button>
                            <button
                                onClick={() => scrollToSection('faqs')}
                                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors duration-200 w-full text-left"
                            >
                                FAQs
                            </button>
                            <Link
                                href="/register"
                                className="block px-3 py-2 text-base font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200 text-center mt-4"
                            >
                                Apply Now!
                            </Link>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero */}
            <section id="hero" className="relative min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800">
                <div className="min-h-screen flex items-center justify-center">
                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
                        {/* Hero Content */}
                        <div className="text-center lg:text-left">
                            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                                Join our <span className="text-blue-200">team!</span>
                            </h1>
                            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                                {`Be part of something extraordinary. We're building the future, and we want you to help shape it.`}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Link
                                    href="/register"
                                    className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 text-lg"
                                >
                                    Apply Now!
                                </Link>
                                <button
                                    onClick={() => scrollToSection('about')}
                                    className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 text-lg"
                                >
                                    Learn More
                                </button>
                            </div>
                        </div>

                        {/* Carousel */}
                        <div className="relative">
                            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
                                {carouselImages.map((image, index) => (
                                    <div
                                        key={image.id}
                                        className={`absolute inset-0 transition-all duration-1000 ${index === currentSlide
                                            ? 'opacity-100 scale-100'
                                            : 'opacity-0 scale-110'
                                            }`}
                                    >
                                        <Image
                                            src={image.url}
                                            alt={image.alt}
                                            width={800}
                                            height={600}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                                    </div>
                                ))}

                                {/* Carousel Chevrons */}
                                <button
                                    onClick={prevSlide}
                                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-300"
                                >
                                    <ChevronLeft size={24} />
                                </button>
                                <button
                                    onClick={nextSlide}
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-2 rounded-full transition-all duration-300"
                                >
                                    <ChevronRight size={24} />
                                </button>

                                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                                    {carouselImages.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentSlide(index)}
                                            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide
                                                ? 'bg-white scale-125'
                                                : 'bg-white/50 hover:bg-white/75'
                                                }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="absolute top-30 w-20 h-20 bg-blue-400/20 rounded-full animate-pulse z-20"></div>
                    </div>
                </div>
            </section>

            {/* About Us */}
            <section id="about" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">About Us</h2>
                        <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            {`We are a contact center based in the United States with operations in Monterrey and Aguascalientes.`}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center p-8 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                            <Users className="mx-auto mb-4 text-blue-600" size={48} />
                            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Collaborative Culture</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {`We value the well-being and voice of every person who works with us. We believe that a relaxed environment without impossible metrics and unnecessary pressure is the key for people to feel valued and perform at their best. At Centris, you are part of a community, not just a number.`}
                            </p>
                        </div>
                        <div className="text-center p-8 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                            <Target className="mx-auto mb-4 text-purple-600" size={48} />
                            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Growth Focused</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {`We focus on both professional and personal growth. We want you to enjoy your work, feel supported, and be part of a workplace where happiness translates into better performance.`}
                            </p>
                        </div>
                        <div className="text-center p-8 rounded-xl bg-gradient-to-br from-green-50 to-green-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                            <Eye className="mx-auto mb-4 text-green-600" size={48} />
                            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Innovation Driven</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {`We're constantly pushing boundaries and exploring new possibilities in technology.`}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="mission" className="py-20 bg-gradient-to-r from-blue-500 to-blue-800 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
                            <p className="text-xl leading-relaxed mb-6">
                                {`To give our partners and their clients the most compelling customer experience. To attract the best talent and create an environment where our people can grow and develop personally and professionally.`}
                            </p>
                        </div>
                        <div className="relative">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-3 h-3 bg-blue-300 rounded-full"></div>
                                        <span className="text-blue-100">Deliver Exceptional Customer Experiences</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-3 h-3 bg-blue-300 rounded-full"></div>
                                        <span className="text-blue-100">Build Strong, Trust-Based Partnerships</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-3 h-3 bg-blue-300 rounded-full"></div>
                                        <span className="text-blue-100">Empower Our People to Thrive</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-3 h-3 bg-blue-300 rounded-full"></div>
                                        <span className="text-blue-100">Promote Personal and Professional Growth</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision */}
            <section id="vision" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Vision</h2>
                        <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="relative">
                            <Image
                                src="/landing/vision.jpeg"
                                alt="Future technology"
                                width={600}
                                height={400}
                                className="rounded-2xl shadow-xl w-full h-96 object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent rounded-2xl"></div>
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold text-gray-800 mb-6">
                                {`What we aim for is...`}
                            </h3>
                            <p className="text-lg text-gray-600 leading-relaxed mb-6">
                                {`To become the most reliable and competitive provider of customer experience and technology solutions for our partners and their markets.`}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Locations */}
            <section id="locations" className="py-20 bg-gray-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Locations</h2>
                        <div className="w-24 h-1 bg-blue-600 mx-auto mb-4"></div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {/* Monterrey Card */}
                        <div className="relative overflow-hidden shadow-xl group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                            <div className="relative h-60">
                                <Image
                                    src="/landing/monterrey-city.jpg"
                                    alt="Monterrey skyline"
                                    width={500}
                                    height={320}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute -bottom-3 left-3 lg:left-6">
                                    <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-wider">MONTERREY</div>
                                </div>
                            </div>

                            <div className="bg-accent-500 text-white p-8">
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-start space-x-3">
                                        <MapPin size={20} className="mt-1 flex-shrink-0" />
                                        <div>
                                            <p className="font-medium">Blvd. Díaz Ordaz 3102</p>
                                            <p className="text-red-100">Col. Santa María, Monterrey, N.L. 64650</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <Phone size={20} className="flex-shrink-0" />
                                        <p>818 477 4915 / 811 1025 776</p>
                                    </div>
                                </div>

                                <div className="flex space-x-4">
                                    <a className="inline-block rounded-full hover:bg-white hover:text-accent-500 border-2 border-white text-white text-sm px-4 py-1" href="https://goo.gl/maps/BF13oHVeZkGcKxFT6" target="_blank">
                                        Open in Google Maps
                                    </a>
                                    <a className="inline-block rounded-full hover:bg-white hover:text-accent-500 border-2 border-white text-white text-sm px-4 py-1" href="https://www.waze.com/en/live-map/directions/centris-30-blvd.-gustavo-diaz-ordaz-monterrey?place=w.170131713.1701382663.24946578" target="_blank">Open in Waze</a>
                                </div>
                            </div>
                        </div>

                        {/* Aguascalientes Card */}
                        <div className="relative overflow-hidden shadow-xl group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                            <div className="relative h-60">
                                <Image
                                    src="/landing/aguascalientes-city.jpg"
                                    alt="Aguascalientes skyline"
                                    width={500}
                                    height={320}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute -bottom-3 left-3 lg:left-6">
                                    <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-wider">AGUASCALIENTES</div>
                                </div>
                            </div>

                            <div className="bg-primary-800 text-white p-8">
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-start space-x-3">
                                        <MapPin size={20} className="mt-1 flex-shrink-0" />
                                        <div>
                                            <p className="font-medium">Av. Convención de 1914 Norte 2177</p>
                                            <p className="text-blue-100">Fracc. Punto Verde, Aguascalientes, Ags. 20126</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <Phone size={20} className="flex-shrink-0" />
                                        <p>449 688 2200 / 449 123 4567</p>
                                    </div>
                                </div>

                                <div className="flex space-x-4">
                                    <a className="inline-block rounded-full hover:bg-white hover:text-primary-800 border-2 border-white text-white text-sm px-4 py-1" href="https://goo.gl/maps/LFKZnZbRKHvbBFC78" target="_blank">Open in Google Maps</a>
                                    <a className="inline-block rounded-full hover:bg-white hover:text-primary-800 border-2 border-white text-white text-sm px-4 py-1" href="https://www.waze.com/en/live-map/directions/mx/ags./aguascalientes/centris-aguascalientes?place=ChIJxyunPN3tKYQRJINT4nBDgHg" target="_blank">Open in Waze</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQs */}
            <section id="faqs" className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
                        <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
                        <p className="text-xl text-gray-600">Everything you need to know about joining our team</p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200"
                                >
                                    <span className="font-semibold text-gray-800">{faq.question}</span>
                                    <ChevronDown
                                        className={`text-blue-600 transition-transform duration-300 ${openFaq === index ? 'rotate-180' : ''
                                            }`}
                                        size={20}
                                    />
                                </button>
                                <div className={`overflow-hidden transition-all duration-300 ${openFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}>
                                    <div className="px-6 py-4 text-gray-600 leading-relaxed">
                                        {faq.answer}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gradient-to-r from-accent-500 to-accent-600 text-white">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold mb-6">Ready?</h2>
                    <p className="text-xl mb-8 text-accent-100">
                        Join a team that values innovation, growth, and yourself.
                    </p>
                    <Link
                        href="/register"
                        className="bg-white text-accent-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105 inline-block"
                    >
                        Start Your Application
                    </Link>
                </div>
            </section>

            <footer className="bg-gray-900 text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <div className="flex justify-center mb-4">
                            <Image src={WhiteLogo} alt="Centris" width={150} height={50} />
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}