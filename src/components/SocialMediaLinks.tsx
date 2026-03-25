import React from 'react';
import { Instagram, Youtube, Facebook } from 'lucide-react';
import { useSocialLinks } from '../hooks/useSocialLinks';

const SocialMediaLinks = () => {
  const { socialLinks } = useSocialLinks();

  const socialIcons = [
    {
      href: socialLinks.instagram || '#',
      icon: <Instagram size={20} />,
      className: 'text-pink-400 hover:text-pink-300'
    },
    {
      href: socialLinks.youtube || '#', 
      icon: <Youtube size={20} />,
      className: 'text-red-500 hover:text-red-400'
    },
    {
      href: socialLinks.facebook || '#',
      icon: <Facebook size={20} />,
      className: 'text-blue-500 hover:text-blue-400'
    }
  ];

  return (
    <div className="flex gap-4">
      {socialIcons.map((social, index) => (
        <a
          key={index}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`text-white hover:text-orange-500 transition-colors ${social.className}`}
        >
          {social.icon}
        </a>
      ))}
    </div>
  );
};

export default SocialMediaLinks;

