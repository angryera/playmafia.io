import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ChooseChain from '../components/modals/ChooseChain';
import HomePage from './HomePage';

export default function GetStartedPage() {
  const [isChooseChainOpen, setIsChooseChainOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Open chain selection for visitors using the get-started link.
  useEffect(() => {
    setIsChooseChainOpen(true);
  }, []);

  const handleModalClose = () => {
    setIsChooseChainOpen(false);
    // Navigate back to home page when modal is closed
    navigate({ pathname: '/', search: location.search });
  };

  return (
    <>
      {/* Render the regular home page as background */}
      <HomePage />

      <ChooseChain
        isOpen={isChooseChainOpen}
        onClose={handleModalClose}
      />
    </>
  );
}
