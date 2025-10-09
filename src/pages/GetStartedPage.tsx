import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HomePage from './HomePage';
import NewPlayer from '../components/modals/NewPlayer';

export default function GetStartedPage() {
  const [isNewPlayerModalOpen, setIsNewPlayerModalOpen] = useState(false);
  const navigate = useNavigate();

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
