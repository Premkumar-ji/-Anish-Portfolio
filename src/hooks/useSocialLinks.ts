import { useState, useEffect } from 'react';

export const useSocialLinks = () => {
  const [socialLinks, setSocialLinks] = useState({
    facebook: '',
    instagram: '',
    youtube: '',
    linkedin: '',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSocialLinks = async () => {
      try {
        const response = await fetch('/api/profile');
        const profile = await response.json();
        setSocialLinks(profile.socialLinks || {});
      } catch (error) {
        console.warn('Social links fetch warning:', error);
        setSocialLinks({});
      } finally {
        setLoading(false);
      }
    };
    fetchSocialLinks();
  }, []);


  return { socialLinks, loading };
};

