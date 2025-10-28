import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HomePage from './HomePage';
import NewPlayer from '../components/modals/NewPlayer';
import { useMetaTags } from '../hooks/useMetaTags';
import { getRandomMetaImage } from '../consts/MetaImages';

export default function GetStartedPage() {
  const [isNewPlayerModalOpen, setIsNewPlayerModalOpen] = useState(false);
  const navigate = useNavigate();

  // Set custom meta tags for this page with rotating signup image
  useMetaTags({
    title: 'Get Started - PlayMafia.io',
    description: 'Sign up to the best blockchain game of 2025. This link gives extra 5$ bonus',
    url: 'https://playmafia.io/get-started',
    image: getRandomMetaImage('signup')
  });

  // Auto-open the New Player modal when this page loads
  useEffect(() => {
    setIsNewPlayerModalOpen(true);
  }, []);

  const handleModalClose = () => {
    setIsNewPlayerModalOpen(false);
    // Navigate back to home page when modal is closed
    navigate('/');
  };

  return (
    <>
      {/* Render the regular home page as background */}
      <HomePage />
      
      {/* New Player Modal */}
      <NewPlayer 
        isOpen={isNewPlayerModalOpen} 
        onClose={handleModalClose} 
      />
    </>
  );
}
