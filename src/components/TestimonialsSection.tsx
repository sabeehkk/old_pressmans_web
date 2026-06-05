import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRegion } from "@/contexts/RegionContext";
import aboutbg from "../assets/background_images/about-bg-gray.webp";

const testimonials = [
  {
    name: "Harry Joseph",
    platform: "@zomato",
    rating: 5,
    title: "Affordable & Filling",
    review: "By far one of the best places for affordable and filling breakfasts! Appreciate the taste and delivery time! Kudos to the team at Pressman!",
  },
  {
    name: "Motaz Irshaid",
    platform: "@zomato",
    rating: 5,
    title: "On Time Delivery",
    review: "This was our first time to try their sandwiches, we ordered for delivery, it has been delivered on time and the sandwiches we ordered was very nice. Will be trying them again soon.",
  },
  {
    name: "Arezoo Muslemi",
    platform: "@Google",
    rating: 5,
    title: "Huge Variety",
    review: "Here at @pressmansme you'll find a HUGE VARIETY of wraps, sandwiches, fresh platters and drinks, and the best part is that they're all organic, fresh and have gluten free bread options too!",
  },
  {
    name: "Fazil Salam",
    platform: "@Google",
    rating: 5,
    title: "Best Bread Bakers",
    review: "The Best Bread bakers in town. The smell when we came inside will make your senses into a different level. You will eat out for sure!!",
  },
  {
    name: "Kishore Bhatia",
    platform: "@Google",
    rating: 5,
    title: "Friendly Staff",
    review: "They have a huge variety of sandwiches. Have also started wraps. Try their paneer and veg sandwiches, they are better than expected. Usually u can get offers on entertainer app for them.",
  },
  {
    name: "Urooj Zafar",
    platform: "@tripadvisor",
    rating: 5,
    title: "Best Sandwiches",
    review: "Sandwiches are served with your choice of breads and freshly baked...in house daily... Country white, Whole wheat, Multicereal and Omega.",
  },
];

const TestimonialCard = ({
  name,
  platform,
  rating,
  title,
  review,
  brandColor,
}: (typeof testimonials)[0] & { brandColor: string }) => {
  return (
    <div
      className="group relative flex-shrink-0 w-[340px] md:w-[380px] bg-cream/95 backdrop-blur-sm rounded-2xl p-6 shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-1"
      style={{ borderColor: `${brandColor}1a`, borderWidth: 1 }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `linear-gradient(to right, var(--accent), ${brandColor}80, var(--accent))` }}
      />
      <div className="flex items-start justify-between mb-4">
        <div>
          <h4 className="font-display text-base font-semibold" style={{ color: brandColor }}>
            {name} <span className="font-sans font-normal" style={{ color: `${brandColor}80` }}>{platform}</span>
          </h4>
          <div className="flex gap-0.5 mt-1">
            {Array.from({ length: rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-accent text-accent" />
            ))}
          </div>
        </div>
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center font-display font-semibold text-lg"
          style={{ background: `linear-gradient(135deg, ${brandColor}33, ${brandColor}4d)`, color: brandColor }}
        >
          {name.charAt(0)}
        </div>
      </div>
      <h5 className="font-display text-lg font-semibold mb-2" style={{ color: brandColor }}>
        {title}
      </h5>
      <p className="font-sans text-sm leading-relaxed line-clamp-4" style={{ color: `${brandColor}b3` }}>
        {review}
      </p>
      <div className="absolute bottom-4 right-4 text-6xl font-serif leading-none select-none" style={{ color: `${brandColor}1a` }}>
        "
      </div>
    </div>
  );
};

const MarqueeRow = ({
  items,
  direction = "left",
  speed = 30,
  brandColor,
}: {
  items: typeof testimonials;
  direction?: "left" | "right";
  speed?: number;
  brandColor: string;
}) => {
  const duplicatedItems = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-4">
      <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l to-transparent z-10 pointer-events-none" />
      <div
        className={cn(
          "flex gap-6 w-max",
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        )}
        style={{ animationDuration: `${speed}s` }}
      >
        {duplicatedItems.map((testimonial, index) => (
          <TestimonialCard key={`${testimonial.name}-${index}`} {...testimonial} brandColor={brandColor} />
        ))}
      </div>
    </div>
  );
};

export const TestimonialsSection = () => {
  const { region } = useRegion();
  const brandColor = region === "india" ? "#8A2735" : "#582414";
  const firstRow = testimonials.slice(0, 3);
  const secondRow = testimonials.slice(3, 6);

  return (
    <section className="py-16 bg-white md:py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12">
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 bg-accent/20 font-sans text-sm font-medium rounded-full mb-4" style={{ color: brandColor }}>
            Customer Love
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4" style={{ color: brandColor }}>
            What Our Customers Say
          </h2>
          <p className="font-sans max-w-2xl mx-auto" style={{ color: `${brandColor}b3` }}>
            Real reviews from our valued customers across all platforms
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <MarqueeRow items={[...firstRow, ...secondRow]} direction="left" speed={40} brandColor={brandColor} />
        <MarqueeRow items={[...secondRow, ...firstRow]} direction="right" speed={45} brandColor={brandColor} />
      </div>
    </section>
  );
};

export default TestimonialsSection;
