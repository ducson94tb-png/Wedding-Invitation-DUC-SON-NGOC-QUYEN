
import React, { useState, useCallback } from 'react';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Invitation from './components/Invitation';
import CeremonyDetails from './components/CeremonyDetails';
import Countdown from './components/Countdown';
import Venue from './components/Venue';
import Gallery from './components/Gallery';
import Closing from './components/Closing';
import MusicPlayer from './components/MusicPlayer';
import RsvpModal from './components/RsvpModal';
import GiftModal from './components/GiftModal';
import Cover from './components/Cover';
import { PartyType } from './types';

const App: React.FC = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [rsvpModalFor, setRsvpModalFor] = useState<PartyType | null>(null);
  const [giftModalFor, setGiftModalFor] = useState<PartyType | null>(null);

  const handleOpenRsvp = useCallback((party: PartyType) => {
    setRsvpModalFor(party);
  }, []);

  const handleOpenGift = useCallback((party: PartyType) => {
    setGiftModalFor(party);
  }, []);

  const handleCloseModals = useCallback(() => {
    setRsvpModalFor(null);
    setGiftModalFor(null);
  }, []);

  return (
    <div className="max-w-md mx-auto bg-[#FFFBF0] text-stone-700 shadow-2xl relative overflow-x-hidden min-h-screen">
      
      {!isOpened && <Cover onOpen={() => setIsOpened(true)} />}

      {isOpened && (
        <div className="animate-fadeIn animation-visible" style={{animationName: 'fadeIn'}}>
          <main>
            <Hero />
            <Intro />
            <CeremonyDetails />

            <Invitation
              partyType={PartyType.Groom}
              onOpenRsvp={() => handleOpenRsvp(PartyType.Groom)}
              onOpenGift={() => handleOpenGift(PartyType.Groom)}
            />
            <Invitation
              partyType={PartyType.Bride}
              onOpenRsvp={() => handleOpenRsvp(PartyType.Bride)}
              onOpenGift={() => handleOpenGift(PartyType.Bride)}
            />
            
            <Countdown />
            <Venue />
            <Gallery />
            <Closing />
          </main>

          <MusicPlayer src="https://statics.pancake.vn/web-media/5e/ee/bf/4a/afa10d3bdf98ca17ec3191ebbfd3c829d135d06939ee1f1b712d731d-w:0-h:0-l:2938934-t:audio/mpeg.mp3" />

          {rsvpModalFor && (
            <RsvpModal partyType={rsvpModalFor} onClose={handleCloseModals} />
          )}
          {giftModalFor && (
            <GiftModal partyType={giftModalFor} onClose={handleCloseModals} />
          )}
        </div>
      )}
    </div>
  );
};

export default App;
