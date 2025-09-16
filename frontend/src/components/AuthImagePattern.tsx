import React from "react";
import { useEffect, useState } from "react";

const dummyImages: string[] = [
  "https://picsum.photos/200?random=1",
  "https://picsum.photos/200?random=2",
  "https://picsum.photos/200?random=3",
  "https://picsum.photos/200?random=4",
  "https://picsum.photos/200?random=5",
  "https://picsum.photos/200?random=6",
  "https://picsum.photos/200?random=7",
  "https://picsum.photos/200?random=8",
  "https://picsum.photos/200?random=9",
  "https://picsum.photos/200?random=10",
  "https://picsum.photos/200?random=11",
  "https://picsum.photos/200?random=12",
  "https://picsum.photos/200?random=13",
  "https://picsum.photos/200?random=14",
  "https://picsum.photos/200?random=15",
  "https://picsum.photos/200?random=16",
  "https://picsum.photos/200?random=17",
  "https://picsum.photos/200?random=18",
  "https://picsum.photos/200?random=19",
  "https://picsum.photos/200?random=20",
];

interface AuthImagePatternProps {
  title: string;
  subtitle: string;
}

const AuthImagePattern: React.FC<AuthImagePatternProps> = ({ title, subtitle }) => {
  const [gridImages, setGridImages] = useState<(string | null)[]>(Array(9).fill(null));

  // Function to pick 9 unique images from the pool
  const pickUniqueImages = (): string[] => {
    const shuffled = [...dummyImages].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 9);
  };

  useEffect(() => {
    setGridImages(pickUniqueImages()); // Initial load

    const interval = setInterval(() => {
      setGridImages(pickUniqueImages());
    }, 3000); // change every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden lg:flex items-center justify-center bg-base-200 p-12">
      <div className="max-w-md text-center">
        <div className="grid grid-cols-3 gap-3 mb-8">
          {gridImages.map((img, i) => (
            <div
              key={i}
              className="aspect-square rounded-2xl overflow-hidden bg-primary/10 relative"
            >
              {img && (
                <img
                  src={img}
                  alt={`grid-${i}`}
                  className="w-full h-full object-cover absolute inset-0 transition-opacity duration-1000 ease-in-out opacity-100"
                />
              )}
            </div>
          ))}
        </div>
        <h2 className="text-2xl font-bold mb-4">{title}</h2>
        <p className="text-base-content/60">{subtitle}</p>
      </div>
    </div>
  );
};

export default AuthImagePattern;
