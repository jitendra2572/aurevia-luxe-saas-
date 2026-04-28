"use client"
import { motion } from 'framer-motion';

export default function PrivacyPage() {
  const sections = [
    {
      title: 'Information We Collect',
      content: 'We collect personal information that you provide to us when you register on our website, place an order, or subscribe to our newsletter. This may include your name, email address, physical address, and phone number.'
    },
    {
      title: 'How We Use Your Information',
      content: 'Your information is primarily used to process your orders, manage your account, and provide you with personalized service. We may also use it to communicate with you about new collections and exclusive offers.'
    },
    {
      title: 'Data Security',
      content: 'Aurevia Luxe employs advanced multi-layer encryption and secure socket layer (SSL) technology to protect your data. Your financial transactions are processed through highly secure, industry-leading payment gateways.'
    },
    {
      title: 'Third-Party Disclosure',
      content: 'We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties except for the purpose of shipping your order and processing your payment.'
    },
    {
      title: 'Cookies',
      content: 'We use cookies to enhance your experience, understand how our website is used, and tailor our marketing efforts. You can choose to disable cookies through your browser settings.'
    }
  ];

  return (
    <div className="bg-black-900 text-white-100 min-h-screen pt-32 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-24">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold-500 uppercase tracking-[0.5em] text-[10px] sm:text-xs mb-6 font-semibold"
          >
            LEGAL
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-serif gold-text mb-8"
          >
            Privacy Mandate
          </motion.h1>
          <p className="text-white-100/50 uppercase tracking-[0.2em] text-[10px] leading-relaxed max-w-xl mx-auto">
             How we protect and respect your personal legacy.
          </p>
        </header>

        <section className="space-y-16 mb-32 border-l border-gold-500/10 pl-12 md:pl-24">
           {sections.map((section, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, x: -10 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="relative"
             >
                <div className="absolute -left-[53px] md:-left-[101px] w-2 h-2 bg-gold-500/50 rounded-full mt-2"></div>
                <h2 className="text-xl md:text-2xl font-serif mb-6 text-gold-500 uppercase tracking-widest leading-7">{section.title}</h2>
                <p className="text-white-100/60 leading-relaxed font-light uppercase tracking-[0.1em] text-[10px] leading-6 max-w-2xl">{section.content}</p>
             </motion.div>
           ))}
        </section>

        <section className="text-center py-24 border-t border-gold-500/10">
           <p className="text-[10px] uppercase tracking-widest text-white-100/40 italic mb-8">
              Last Updated: March 20, 2024
           </p>
           <button className="btn-outline">Download PDF Version</button>
        </section>
      </div>
    </div>
  );
}
