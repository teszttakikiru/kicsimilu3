import React from 'react';

interface SectionHeaderProps {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  badgeColor?: string;
  titleGradient?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  titleHighlight,
  description,
  badgeColor = 'bg-red-600/20 border-red-500/30 text-red-400',
  titleGradient = 'from-red-500 to-orange-500'
}) => {
  return (
    <div className="text-center mb-12 sm:mb-16">
      <div className={`inline-block px-4 py-2 ${badgeColor} border rounded-full text-sm font-medium mb-6`}>
        {badge}
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-6 tracking-wide px-4">
        {title}
        <span className={`text-transparent bg-clip-text bg-gradient-to-r ${titleGradient}`}> {titleHighlight}</span>
      </h2>
      <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-4">
        {description}
      </p>
    </div>
  );
};

export default SectionHeader;