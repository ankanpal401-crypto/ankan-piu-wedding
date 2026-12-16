import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import InvitationCard from './components/InvitationCard';
import MusicPlayer from './components/MusicPlayer';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FamilySection from './components/FamilySection';
import MomentSpotlightSection from './components/MomentSpotlightSection';
import JourneyGallery from './components/JourneyGallery';
import { WEDDING_CONFIG } from './data/weddingData';
import EventsSection from './components/EventsSection';
import RsvpSection from './components/RsvpSection';
import Footer from './components/Footer';
import HostManagerModal from './components/HostManagerModal';
import BiyeAmbientMotion from './components/BiyeAmbientMotion';

export default function App() {
  const [cardOpened, setCardOpened] = useState(false);
  const [weddingData, setWeddingData] = useState(null);
  const [managerOpen, setManagerOpen] = useState(false);
  const [rsvpRefreshKey, setRsvpRefreshKey] = useState(0);
  const musicPlayerRef = useRef(null);

  useEffect(() => {
    let active = true;
    fetch('/api/wedding')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setWeddingData(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleOpenInvitation = () => {
    musicPlayerRef.current?.startPlayback();
    setTimeout(() => {
      setCardOpened(true);
    }, 850);
  };

  const handleReplayCard = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCardOpened(false);
  };

  const handleDataChanged = (updatedPayload, bumpRsvp = false) => {
    if (updatedPayload) setWeddingData(updatedPayload);
    if (bumpRsvp) setRsvpRefreshKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#3B1219]">
      <InvitationCard isOpen={cardOpened} onOpen={handleOpenInvitation} />

      <BiyeAmbientMotion active={cardOpened} />

      <MusicPlayer ref={musicPlayerRef} visible={cardOpened} dbAudio={weddingData?.audio} />

      <HostManagerModal
        open={managerOpen}
        onClose={() => setManagerOpen(false)}
        weddingData={weddingData}
        onDataChanged={handleDataChanged}
      />

      <motion.div
        initial={false}
        animate={{
          opacity: cardOpened ? 1 : 0.15,
          scale: cardOpened ? 1 : 0.985,
        }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        aria-hidden={!cardOpened}
        className={!cardOpened ? 'h-screen overflow-hidden pointer-events-none select-none' : ''}
      >
        <Navbar onReplayCard={handleReplayCard} />
        <main>
          <HeroSection settings={weddingData?.settings} />
          <FamilySection settings={weddingData?.settings} />
          <MomentSpotlightSection
            id="promise"
            i18nPrefix="promise"
            imageSrc={WEDDING_CONFIG.firstPromiseImage}
            aspectClass="aspect-[4/3]"
            bgClass="bg-[#F8EBD2]/55"
          />
          <MomentSpotlightSection
            id="outing"
            i18nPrefix="outing"
            imageSrc={WEDDING_CONFIG.firstOutingImage}
            aspectClass="aspect-[4/3]"
            imagePositionClass="object-top"
            reverseOnDesktop
            bgClass="bg-[#FDF6E7]"
          />
          <MomentSpotlightSection
            id="home-visit"
            i18nPrefix="homeVisit"
            imageSrc={WEDDING_CONFIG.firstHomeVisitImage}
            aspectClass="aspect-[4/3]"
            imagePositionClass="object-top"
            bgClass="bg-[#F8EBD2]/55"
          />
          <MomentSpotlightSection
            id="eternal-glance"
            i18nPrefix="eternalGlance"
            imageSrc={WEDDING_CONFIG.eternalGlanceImage}
            aspectClass="aspect-[4/4.6]"
            imagePositionClass="object-top"
            reverseOnDesktop
            bgClass="bg-[#FDF6E7]"
          />
          <JourneyGallery dbChapters={weddingData?.chapters} />
          <EventsSection dbCeremonies={weddingData?.ceremonies} />
          <RsvpSection refreshKey={rsvpRefreshKey} />
        </main>
        <Footer
          onReplayCard={handleReplayCard}
          onOpenManager={() => setManagerOpen(true)}
        />
      </motion.div>
    </div>
  );
}
