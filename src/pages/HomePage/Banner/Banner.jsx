import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

const bannerData = [
  {
    id: 1,
    image: "https://i.ibb.co/Q7mVXY0w/2-1-Need-Based-Scholarships.jpg",
    heading: "Fully Funded Scholarships in Canada",
    description:
      "Explore top Canadian universities offering 100% scholarships for international students.",
    buttonText: "Apply Now",
  },
  {
    id: 2,
    image: "https://i.ibb.co/qLpPnz3b/scholarship-canada.webp",
    heading: "Study in Germany with 70% Tuition Waiver",
    description:
      "Apply now and grab your spot at top German institutions with partial funding.",
    buttonText: "Explore Now",
  },
  {
    id: 3,
    image: "https://i.ibb.co/Zpvgq4HL/scholarship-landing.webp",
    heading: "UK Undergraduate Grants Open Now",
    description:
      "Don’t miss out on the UK government and university-funded undergraduate programs.",
    buttonText: "Apply Now",
  },
];

const Banner = () => {
  return (
    <section className="max-w-7xl mx-auto mt-6 px-4">
      <Carousel
        autoPlay
        infiniteLoop
        showThumbs={false}
        showStatus={false}
        interval={4000}
        transitionTime={800}
      >
        {bannerData.map((slide) => (
          <div
            key={slide.id}
            className="relative h-[300px] md:h-[400px] lg:h-[600px] rounded-md overflow-hidden"
          >
            <img
              src={slide.image}
              alt={slide.heading}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center">
              <div className="text-left text-white p-6 md:p-12 lg:p-16 max-w-xl">
                <h2 className="text-xl md:text-3xl lg:text-4xl font-bold">
                  {slide.heading}
                </h2>
                <p className="mt-2 md:mt-4 text-sm md:text-base lg:text-lg">
                  {slide.description}
                </p>
                <button className="mt-4 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md">
                  {slide.buttonText}
                </button>
              </div>
            </div>
          </div>
        ))}
      </Carousel>
    </section>
  );
};

export default Banner;
