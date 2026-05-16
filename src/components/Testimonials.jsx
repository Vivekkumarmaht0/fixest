import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
    {
        name: 'Rahul Sharma',
        role: 'Software Engineer',
        initials: 'RS',
        review: 'Incredible service! The technician arrived within an hour and fixed my iPhone screen right in front of me. Highly recommend.',
        rating: 5
    },
    {
        name: 'Priya Mehra',
        role: 'Freelance Designer',
        initials: 'PM',
        review: 'My Mac was dead, and Apple asked for a fortune. These guys fixed the motherboard issue at a fraction of the cost, at my home!',
        rating: 5
    },
    {
        name: 'Vikram Singh',
        role: 'Business Owner',
        initials: 'VS',
        review: 'Very professional. Transparent pricing and no hidden charges. The 6-month warranty gives a lot of peace of mind.',
        rating: 5
    },
    {
        name: 'Anjali Desai',
        role: 'College Student',
        initials: 'AD',
        review: 'My battery was draining so fast before exams. Fixest came to my dorm and changed it in 15 minutes! Absolute lifesavers.',
        rating: 5
    },
    {
        name: 'Rohan Gupta',
        role: 'Photographer',
        initials: 'RG',
        review: 'I broke my camera lens on my phone. The technician was super polite and replaced it perfectly. Photos look amazing again.',
        rating: 4
    },
    {
        name: 'Neha Kapoor',
        role: 'Marketing Manager',
        initials: 'NK',
        review: 'Booking was so easy, and they communicated clearly throughout the process. Definitely my go-to for any tech repairs now.',
        rating: 5
    }
];

const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prev = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
        );
    };

    // Optional standard auto-sliding if the user sits on the section
    useEffect(() => {
        const timer = setInterval(() => {
            next();
        }, 6000);
        return () => clearInterval(timer);
    }, [currentIndex]);

    return (
        <section className="py-24 px-6 bg-light" id="testimonials">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-black text-textHead mb-4">
                        Loved By Our <span className="text-primary">Customers</span>
                    </h2>
                    <p className="text-lg text-textBody max-w-2xl mx-auto">
                        Don't just take our word for it. See what our happy customers have to say about our doorstep services.
                    </p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Slider container */}
                    <div className="overflow-hidden px-4 md:px-12 py-8">
                        <div
                            className="flex transition-transform duration-500 ease-in-out"
                            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                        >
                            {testimonials.map((testimonial, index) => (
                                <div key={index} className="w-full flex-shrink-0 px-2 sm:px-6">
                                    <div className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-borderLight relative h-full flex flex-col justify-between">
                                        {/* Quote Icon Background */}
                                        <div className="absolute top-8 right-8 text-blue-50 opacity-50 z-0">
                                            <Quote className="w-20 h-20 fill-current" />
                                        </div>

                                        <div>
                                            <div className="flex gap-1 mb-8 relative z-10">
                                                {[...Array(testimonial.rating)].map((_, i) => (
                                                    <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                                                ))}
                                            </div>

                                            <p className="text-gray-700 text-xl md:text-2xl font-medium italic mb-10 leading-relaxed relative z-10">
                                                "{testimonial.review}"
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-4 relative z-10">
                                            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xl border border-emerald-100">
                                                {testimonial.initials}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-lg text-textHead">{testimonial.name}</h4>
                                                <p className="text-sm font-medium text-gray-500">{testimonial.role}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Buttons for Slider */}
                    <button
                        onClick={prev}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -ml-2 md:-ml-8 bg-white p-3 md:p-4 rounded-full shadow-lg border border-gray-100 text-gray-400 hover:text-primary hover:scale-110 active:scale-95 transition-all outline-none z-10 hidden sm:block delay-75"
                        aria-label="Previous testimonial"
                    >
                        <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
                    </button>

                    <button
                        onClick={next}
                        className="absolute right-0 top-1/2 -translate-y-1/2 -mr-2 md:-mr-8 bg-white p-3 md:p-4 rounded-full shadow-lg border border-gray-100 text-gray-400 hover:text-primary hover:scale-110 active:scale-95 transition-all outline-none z-10 hidden sm:block delay-75"
                        aria-label="Next testimonial"
                    >
                        <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
                    </button>

                    {/* Dots indicator */}
                    <div className="flex justify-center gap-2 mt-2">
                        {testimonials.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentIndex(idx)}
                                className={`h-2.5 rounded-full transition-all duration-300 ${currentIndex === idx ? 'bg-primary w-8' : 'bg-gray-300 w-2.5 hover:bg-gray-400'}`}
                                aria-label={`Go to testimonial ${idx + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
