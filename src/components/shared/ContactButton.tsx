import React from 'react';

interface ContactButtonProps {
  icon: React.ReactNode;
  text: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

const ContactButton: React.FC<ContactButtonProps> = ({
  icon,
  text,
  href,
  onClick,
  variant = 'primary',
  className = ''
}) => {
  const baseClasses = "font-bold py-3 px-6 rounded-xl transition-colors duration-200 border";
  const variantClasses = variant === 'primary' 
    ? "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white border-red-500/50"
    : "bg-white/20 hover:bg-white/30 text-white border-white/30";

  const Component = href ? 'a' : 'button';
  const props = href ? { href, target: href.startsWith('http') ? '_blank' : '_self', rel: href.startsWith('http') ? 'noopener noreferrer' : '' } : { onClick };

  return (
    <Component
      {...props}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      <span className="flex items-center justify-center">
        {icon}
        <span className="ml-2">{text}</span>
      </span>
    </Component>
  );
};

export default ContactButton;