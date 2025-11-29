import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

interface MatchingCardProps {
  name: string;
  age: number;
  bio: string;
  interests: string[];
  image: string;
  onSwipe: (direction: 'left' | 'right') => void;
}

const MatchingCard: React.FC<MatchingCardProps> = ({
  name,
  age,
  bio,
  interests,
  image,
  onSwipe,
}) => {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (_event: any, info: any) => {
    if (Math.abs(info.offset.x) > 100) {
      onSwipe(info.offset.x > 0 ? 'right' : 'left');
    }
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: -200, right: 200 }}
      style={{ x, rotate, opacity }}
      onDragEnd={handleDragEnd}
      className="w-full cursor-grab active:cursor-grabbing"
    >
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="relative h-96 sm:h-[450px]">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <h3 className="text-3xl font-bold mb-1">
              {name}, {age}
            </h3>
            <p className="text-sm text-gray-200 mb-3">{bio}</p>
            <div className="flex flex-wrap gap-2">
              {interests.map((interest, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MatchingCard;
