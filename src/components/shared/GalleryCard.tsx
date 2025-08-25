import React from 'react';

interface GalleryCardProps {
  src: string;
  alt: string;
  title: string;
  description: string;
  tags?: string[];
  className?: string;
}

const GalleryCard: React.FC<GalleryCardProps> = ({
  src,
  alt,
  title,
  description,
  tags = [],
  className = ''
}) => {
  return (
    <div className={`relative ${className}`}>
      <div className="relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-3xl overflow-hidden border border-gray-700/50 hover:border-gray-600/50 transition-colors duration-200">
        <div className="relative h-80">
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        </div>
        <div className="p-6">
          <h4 className="text-white font-bold text-xl mb-3">{title}</h4>
          <p className="text-gray-200 text-base mb-4">{description}</p>
          {tags.length > 0 && (
            <div className="flex items-center space-x-4 flex-wrap gap-2">
              {tags.map((tag, index) => (
                <span key={index} className="text-sm font-medium px-2 py-1 bg-gray-700/30 rounded-lg">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GalleryCard;