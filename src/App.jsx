import React, { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, Clock, Star, ChevronRight, Instagram, Facebook, Twitter } from 'lucide-react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const navigation = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Our Team', id: 'team' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Offers', id: 'offers' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contact', id: 'contact' }
  ];

  const services = [
    {
      title: 'Hair Styling',
      description: 'Expert cuts, coloring, and treatments for all hair types',
      price: 'From $50',
      icon: '💇'
    },
    {
      title: 'Facial Treatments',
      description: 'Rejuvenating facials tailored to your skin needs',
      price: 'From $80',
      icon: '✨'
    },
    {
      title: 'Manicure & Pedicure',
      description: 'Complete nail care with premium products',
      price: 'From $35',
      icon: '💅'
    },
    {
      title: 'Makeup',
      description: 'Professional makeup for all occasions',
      price: 'From $70',
      icon: '💄'
    },
    {
      title: 'Spa Therapy',
      description: 'Relaxing massage and body treatments',
      price: 'From $100',
      icon: '🧖'
    },
    {
      title: 'Bridal Packages',
      description: 'Complete bridal beauty solutions',
      price: 'From $500',
      icon: '👰'
    }
  ];

  const team = [
    {
      name: 'Sarah Mitchell',
      role: 'Master Stylist',
      experience: '15 years',
      specialty: 'Hair Color & Extensions',
      image: '👩‍🦰'
    },
    {
      name: 'Emily Chen',
      role: 'Esthetician',
      experience: '10 years',
      specialty: 'Facial & Skin Care',
      image: '👩'
    },
    {
      name: 'Jessica Rodriguez',
      role: 'Nail Specialist',
      experience: '8 years',
      specialty: 'Nail Art & Design',
      image: '👩‍🦱'
    },
    {
      name: 'Amanda Taylor',
      role: 'Makeup Artist',
      experience: '12 years',
      specialty: 'Bridal & Special Events',
      image: '👱‍♀️'
    }
  ];

  const offers = [
    {
      title: 'New Client Special',
      discount: '20% OFF',
      description: 'First visit discount on any service',
      validity: 'Valid for 30 days',
      code: 'NEW20'
    },
    {
      title: 'Bridal Package',
      discount: 'Save $200',
      description: 'Complete bridal beauty package',
      validity: 'Book 3 months in advance',
      code: 'BRIDE200'
    },
    {
      title: 'Spa Day Special',
      discount: '30% OFF',
      description: 'Facial + Massage + Mani/Pedi',
      validity: 'Monday - Thursday only',
      code: 'SPA30'
    },
    {
      title: 'Referral Bonus',
      discount: '$25 Credit',
      description: 'Refer a friend and earn credits',
      validity: 'No expiry',
      code: 'REFER25'
    }
  ];

  const testimonials = [
    {
      name: 'Rachel Thompson',
      rating: 5,
      review: 'Absolutely amazing experience! Sarah gave me the best hair color of my life. The salon is beautiful and the staff is so welcoming.',
      service: 'Hair Coloring'
    },
    {
      name: 'Lisa Anderson',
      rating: 5,
      review: 'Emily facials are incredible. My skin has never looked better. I come here monthly and would not go anywhere else!',
      service: 'Facial Treatment'
    },
    {
      name: 'Maria Garcia',
      rating: 5,
      review: 'The bridal package was worth every penny. Amanda made me look stunning on my wedding day. Highly recommend!',
      service: 'Bridal Package'
    },
    {
      name: 'Jennifer Lee',
      rating: 5,
      review: 'Jessica is a nail art genius! The attention to detail and the quality of work is outstanding. My nails always look perfect.',
      service: 'Nail Art'
    }
  ];

  const galleryImages = [
    { category: 'Hair', image: '../assets/hair.png', desc: 'Balayage Hair Color' },
    { category: 'Nails', image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=500&h=500&fit=crop', desc: 'French Manicure' },
    { category: 'Makeup', image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=500&h=500&fit=crop', desc: 'Bridal Makeup' },
    { category: 'Spa', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&h=500&fit=crop', desc: 'Facial Treatment' },
    { category: 'Hair', image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&h=500&fit=crop', desc: 'Pixie Cut Style' },
    { category: 'Nails', image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=500&h=500&fit=crop', desc: 'Gel Nail Art' },
    { category: 'Makeup', image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=500&h=500&fit=crop', desc: 'Glam Evening Look' },
    { category: 'Spa', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=500&h=500&fit=crop', desc: 'Massage Therapy' },
    { category: 'Hair', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&h=500&fit=crop', desc: 'Blonde Highlights' }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your booking request! We will contact you shortly to confirm your appointment.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      time: '',
      message: ''
    });
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return (
          <div>
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white py-32 px-4">
              <div className="max-w-7xl mx-auto text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">Welcome to Glamora Salon</h1>
                <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">Where Beauty Meets Excellence</p>
                <p className="text-lg mb-10 max-w-2xl mx-auto">Transform your look with our expert stylists and premium beauty services</p>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
                >
                  Book Appointment
                </button>
              </div>
            </div>

            {/* Quick Services */}
            <div className="py-20 px-4 bg-gray-50">
              <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-4">Our Services</h2>
                <p className="text-center text-gray-600 mb-12">Discover our range of premium beauty treatments</p>
                <div className="grid md:grid-cols-3 gap-8">
                  {services.slice(0, 3).map((service, idx) => (
                    <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
                      <div className="text-5xl mb-4">{service.icon}</div>
                      <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                      <p className="text-gray-600 mb-4">{service.description}</p>
                      <p className="text-purple-600 font-semibold text-lg">{service.price}</p>
                    </div>
                  ))}
                </div>
                <div className="text-center mt-10">
                  <button 
                    onClick={() => setCurrentPage('services')}
                    className="text-purple-600 font-semibold inline-flex items-center hover:text-purple-700"
                  >
                    View All Services <ChevronRight className="ml-2" />
                  </button>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="py-20 px-4">
              <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12">Why Choose Glamora?</h2>
                <div className="grid md:grid-cols-4 gap-8">
                  <div className="text-center">
                    <div className="text-5xl mb-4">⭐</div>
                    <h3 className="text-xl font-bold mb-2">Expert Team</h3>
                    <p className="text-gray-600">Certified professionals with years of experience</p>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl mb-4">💎</div>
                    <h3 className="text-xl font-bold mb-2">Premium Products</h3>
                    <p className="text-gray-600">Only the finest beauty products and tools</p>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl mb-4">🏆</div>
                    <h3 className="text-xl font-bold mb-2">Award Winning</h3>
                    <p className="text-gray-600">Recognized for excellence in beauty services</p>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl mb-4">😊</div>
                    <h3 className="text-xl font-bold mb-2">Happy Clients</h3>
                    <p className="text-gray-600">Thousands of satisfied customers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'about':
        return (
          <div className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-5xl font-bold text-center mb-6">About Glamora Salon</h1>
              <p className="text-center text-gray-600 text-xl mb-16 max-w-3xl mx-auto">Your trusted beauty destination since 2010</p>
              
              <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                <div>
                  <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Glamora Salon was founded with a simple vision: to create a luxurious sanctuary where beauty, wellness, and confidence come together. What started as a small boutique salon has grown into a premier beauty destination.
                  </p>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Over the years, we have built a reputation for excellence, combining cutting-edge techniques with timeless beauty traditions. Our team of skilled professionals is dedicated to making every visit an exceptional experience.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    We believe that true beauty comes from feeling confident and cared for. That is why we focus not just on the latest trends, but on personalized service that brings out the best in each client.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-pink-400 to-purple-500 rounded-3xl p-12 text-white text-center">
                  <div className="text-7xl mb-6">✨</div>
                  <h3 className="text-3xl font-bold mb-4">13+ Years</h3>
                  <p className="text-xl">of Beauty Excellence</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-3xl p-12 mb-20">
                <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="text-5xl mb-4">💖</div>
                    <h3 className="text-xl font-bold mb-3">Passion</h3>
                    <p className="text-gray-600">We love what we do and it shows in every service</p>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl mb-4">🎯</div>
                    <h3 className="text-xl font-bold mb-3">Excellence</h3>
                    <p className="text-gray-600">Committed to the highest standards of quality</p>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl mb-4">🤝</div>
                    <h3 className="text-xl font-bold mb-3">Care</h3>
                    <p className="text-gray-600">Your comfort and satisfaction are our priority</p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <div className="text-4xl font-bold text-purple-600 mb-2">10,000+</div>
                  <p className="text-gray-600 text-lg">Happy Clients</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <div className="text-4xl font-bold text-purple-600 mb-2">50+</div>
                  <p className="text-gray-600 text-lg">Beauty Services</p>
                </div>
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <div className="text-4xl font-bold text-purple-600 mb-2">15+</div>
                  <p className="text-gray-600 text-lg">Expert Professionals</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'services':
        return (
          <div className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-5xl font-bold text-center mb-6">Our Services</h1>
              <p className="text-center text-gray-600 text-xl mb-16">Premium beauty treatments tailored just for you</p>
              
              <div className="grid md:grid-cols-3 gap-8">
                {services.map((service, idx) => (
                  <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
                    <div className="text-6xl mb-4">{service.icon}</div>
                    <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    <div className="flex justify-between items-center">
                      <p className="text-purple-600 font-bold text-xl">{service.price}</p>
                      <button 
                        onClick={() => setCurrentPage('contact')}
                        className="bg-purple-600 text-white px-6 py-2 rounded-full hover:bg-purple-700 transition"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-12 text-white text-center">
                <h2 className="text-3xl font-bold mb-4">Not Sure Which Service to Choose?</h2>
                <p className="text-xl mb-8">Our beauty consultants are here to help you find the perfect treatment</p>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition"
                >
                  Get Free Consultation
                </button>
              </div>
            </div>
          </div>
        );

      case 'team':
        return (
          <div className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-5xl font-bold text-center mb-6">Meet Our Team</h1>
              <p className="text-center text-gray-600 text-xl mb-16">Expert professionals dedicated to your beauty</p>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {team.map((member, idx) => (
                  <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2">
                    <div className="bg-gradient-to-br from-purple-400 to-pink-400 p-12 text-center">
                      <div className="text-8xl">{member.image}</div>
                    </div>
                    <div className="p-6 text-center">
                      <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                      <p className="text-purple-600 font-semibold mb-3">{member.role}</p>
                      <p className="text-gray-600 mb-2">Experience: {member.experience}</p>
                      <p className="text-sm text-gray-500">{member.specialty}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-20 bg-gray-50 rounded-3xl p-12">
                <h2 className="text-3xl font-bold text-center mb-8">Why Our Team Stands Out</h2>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="text-5xl mb-4">📜</div>
                    <h3 className="text-xl font-bold mb-2">Certified Experts</h3>
                    <p className="text-gray-600">All team members hold professional certifications</p>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl mb-4">📚</div>
                    <h3 className="text-xl font-bold mb-2">Continuous Training</h3>
                    <p className="text-gray-600">Regular workshops on latest techniques and trends</p>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl mb-4">🎨</div>
                    <h3 className="text-xl font-bold mb-2">Creative Excellence</h3>
                    <p className="text-gray-600">Award-winning stylists and beauty specialists</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'gallery':
        return (
          <div className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-5xl font-bold text-center mb-6">Our Gallery</h1>
              <p className="text-center text-gray-600 text-xl mb-16">Explore our work and get inspired</p>
              
              <div className="grid md:grid-cols-3 gap-6">
                {galleryImages.map((item, idx) => (
                  <div key={idx} className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:scale-105">
                    <img 
                      src={item.image} 
                      alt={item.desc}
                      className="w-full h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all flex items-end p-6">
                      <div className="text-white transform translate-y-full group-hover:translate-y-0 transition-transform">
                        <p className="text-sm font-semibold mb-1">{item.category}</p>
                        <p className="text-lg font-bold">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-16 text-center">
                <p className="text-gray-600 mb-6">Follow us on social media for daily beauty inspiration</p>
                <div className="flex justify-center gap-4">
                  <button className="bg-linear-to-r from-purple-500 to-pink-500 text-white p-3 rounded-full hover:scale-110 transition">
                    <Instagram size={24} />
                  </button>
                  <button className="bg-linear-to-r from-purple-500 to-pink-500 text-white p-3 rounded-full hover:scale-110 transition">
                    <Facebook size={24} />
                  </button>
                  <button className="bg-linear-to-r from-purple-500 to-pink-500 text-white p-3 rounded-full hover:scale-110 transition">
                    <Twitter size={24} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'offers':
        return (
          <div className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-5xl font-bold text-center mb-6">Special Offers</h1>
              <p className="text-center text-gray-600 text-xl mb-16">Exclusive deals and packages just for you</p>
              
              <div className="grid md:grid-cols-2 gap-8">
                {offers.map((offer, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
                    <div className="flex justify-between items-start mb-6">
                      <h3 className="text-3xl font-bold">{offer.title}</h3>
                      <div className="bg-white text-purple-600 px-4 py-2 rounded-full font-bold text-xl">
                        {offer.discount}
                      </div>
                    </div>
                    <p className="text-xl mb-4">{offer.description}</p>
                    <p className="text-sm mb-6 opacity-90">Valid: {offer.validity}</p>
                    <div className="flex items-center justify-between border-t border-white border-opacity-30 pt-4">
                      <div>
                        <p className="text-sm opacity-80 mb-1">Promo Code</p>
                        <p className="text-2xl font-bold">{offer.code}</p>
                      </div>
                      <button 
                        onClick={() => setCurrentPage('contact')}
                        className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-16 bg-gray-50 rounded-3xl p-12 text-center">
                <h2 className="text-3xl font-bold mb-4">Want More Exclusive Deals?</h2>
                <p className="text-gray-600 mb-8 text-lg">Join our VIP membership program and get access to exclusive discounts and priority booking</p>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="bg-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-700 transition"
                >
                  Learn More About VIP
                </button>
              </div>
            </div>
          </div>
        );

      case 'testimonials':
        return (
          <div className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-5xl font-bold text-center mb-6">Client Testimonials</h1>
              <p className="text-center text-gray-600 text-xl mb-16">Hear what our clients say about us</p>
              
              <div className="grid md:grid-cols-2 gap-8">
                {testimonials.map((testimonial, idx) => (
                  <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                    <div className="flex items-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="text-yellow-400 fill-current" size={24} />
                      ))}
                    </div>
                    <p className="text-gray-700 mb-6 text-lg italic leading-relaxed">{testimonial.review}</p>
                    <div className="flex justify-between items-center border-t pt-4">
                      <div>
                        <p className="font-bold text-lg">{testimonial.name}</p>
                        <p className="text-gray-500 text-sm">{testimonial.service}</p>
                      </div>
                      <div className="text-4xl">😊</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-12 text-white text-center">
                <h2 className="text-3xl font-bold mb-4">Join Our Happy Clients</h2>
                <p className="text-xl mb-8">Experience the Glamora difference today</p>
                <button 
                  onClick={() => setCurrentPage('contact')}
                  className="bg-white text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition"
                >
                  Book Your Appointment
                </button>
              </div>

              <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-5xl font-bold text-purple-600 mb-2">4.9/5</div>
                  <p className="text-gray-600">Average Rating</p>
                </div>
                <div>
                  <div className="text-5xl font-bold text-purple-600 mb-2">98%</div>
                  <p className="text-gray-600">Client Satisfaction</p>
                </div>
                <div>
                  <div className="text-5xl font-bold text-purple-600 mb-2">1000+</div>
                  <p className="text-gray-600">5-Star Reviews</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="py-20 px-4">
            <div className="max-w-7xl mx-auto">
              <h1 className="text-5xl font-bold text-center mb-6">Book Appointment</h1>
              <p className="text-center text-gray-600 text-xl mb-16">Reserve your spot for a transformative beauty experience</p>
              
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-8 text-white mb-8">
                    <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                    
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <MapPin className="mt-1 flex-shrink-0" size={24} />
                        <div>
                          <p className="font-semibold mb-1">Address</p>
                          <p>123 Beauty Boulevard, Suite 100<br />Beverly Hills, CA 90210</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-4">
                        <Phone className="mt-1 flex-shrink-0" size={24} />
                        <div>
                          <p className="font-semibold mb-1">Phone</p>
                          <p>(555) 123-4567</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-4">
                        <Mail className="mt-1 flex-shrink-0" size={24} />
                        <div>
                          <p className="font-semibold mb-1">Email</p>
                          <p>hello@glamorasalon.com</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-4">
                        <Clock className="mt-1 flex-shrink-0" size={24} />
                        <div>
                          <p className="font-semibold mb-1">Hours</p>
                          <p>Mon - Fri: 9:00 AM - 8:00 PM<br />
                          Sat: 9:00 AM - 6:00 PM<br />
                          Sun: 10:00 AM - 5:00 PM</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-3xl p-8">
                    <h3 className="text-2xl font-bold mb-4">Why Book With Us?</h3>
                    <ul className="space-y-3">
                      <li className="flex items-center gap-3">
                        <span className="text-2xl">✓</span>
                        <span>Same-day appointments available</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="text-2xl">✓</span>
                        <span>Free consultation included</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="text-2xl">✓</span>
                        <span>Flexible rescheduling policy</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <span className="text-2xl">✓</span>
                        <span>Premium products used</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white rounded-3xl shadow-lg p-8">
                  <h2 className="text-3xl font-bold mb-6">Book Your Appointment</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Phone *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="(555) 123-4567"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Select Service *</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="">Choose a service...</option>
                        {services.map((service, idx) => (
                          <option key={idx} value={service.title}>{service.title}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">Preferred Date *</label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>

                      <div>
                        <label className="block text-gray-700 font-semibold mb-2">Preferred Time *</label>
                        <input
                          type="time"
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Additional Notes</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows="4"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Any special requests or requirements..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-lg text-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 shadow-lg"
                    >
                      Confirm Booking
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <nav className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="text-3xl">✨</div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Glamora Salon
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    window.scrollTo(0, 0);
                  }}
                  className={`font-semibold transition-colors ${
                    currentPage === item.id
                      ? 'text-purple-600'
                      : 'text-gray-700 hover:text-purple-600'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden mt-4 pb-4 border-t pt-4">
              <div className="flex flex-col gap-4">
                {navigation.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setMobileMenuOpen(false);
                      window.scrollTo(0, 0);
                    }}
                    className={`text-left font-semibold py-2 px-4 rounded-lg transition-colors ${
                      currentPage === item.id
                        ? 'bg-purple-100 text-purple-600'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main>{renderPage()}</main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="text-3xl">✨</div>
                <h3 className="text-2xl font-bold">Glamora Salon</h3>
              </div>
              <p className="text-gray-400">
                Your trusted beauty destination for premium salon services and exceptional care.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => setCurrentPage('about')} className="text-gray-400 hover:text-white transition">
                    About Us
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentPage('services')} className="text-gray-400 hover:text-white transition">
                    Services
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentPage('team')} className="text-gray-400 hover:text-white transition">
                    Our Team
                  </button>
                </li>
                <li>
                  <button onClick={() => setCurrentPage('contact')} className="text-gray-400 hover:text-white transition">
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Hair Styling</li>
                <li>Facial Treatments</li>
                <li>Nail Care</li>
                <li>Makeup Services</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Contact Info</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center gap-2">
                  <Phone size={18} />
                  <span>(555) 123-4567</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={18} />
                  <span>hello@glamorasalon.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin size={18} />
                  <span>Beverly Hills, CA</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Glamora Salon. All rights reserved.
            </p>
            <div className="flex gap-4">
              <button className="text-gray-400 hover:text-white transition">
                <Instagram size={24} />
              </button>
              <button className="text-gray-400 hover:text-white transition">
                <Facebook size={24} />
              </button>
              <button className="text-gray-400 hover:text-white transition">
                <Twitter size={24} />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;