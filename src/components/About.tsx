import { Sparkles, Gem, ShoppingBag, Scissors, Truck, ShieldCheck } from 'lucide-react';
import { AboutData } from '../types';

interface Props {
  data: AboutData;
}

const featureIcons = [Sparkles, Gem, ShoppingBag, Scissors, Truck, ShieldCheck];

export default function About({ data }: Props) {
  return (
    <section id="about" className="py-20 md:py-28 px-4 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-lighter/50 to-dark" />
      <div className="absolute inset-0 moroccan-pattern opacity-30" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold/60 text-sm font-medium tracking-wider">تعرف علينا</span>
          <h2 className="text-3xl md:text-5xl font-bold text-cream mt-3">{data.title}</h2>
          <div className="flex items-center justify-center gap-4 mt-5">
            <div className="w-12 h-px bg-gold" />
            <div className="w-2 h-2 rotate-45 bg-gold" />
            <div className="w-12 h-px bg-gold" />
          </div>
        </div>

        {/* Description */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-cream/50 text-base md:text-lg leading-loose">{data.description}</p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.features.map((feature, index) => {
            const Icon = featureIcons[index % featureIcons.length];
            return (
              <div
                key={index}
                className="group glass-gold rounded-2xl p-6 hover:bg-gold/10 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4 group-hover:bg-gold/20 transition-colors">
                  <Icon size={22} className="text-gold" />
                </div>
                <p className="text-cream/70 font-medium text-sm">{feature}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
