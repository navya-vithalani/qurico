'use client';

import { useEffect, useRef } from 'react';
import { Modal } from '@/components/ui';

export interface PromoVideoModalProps {
  open: boolean;
  onClose: () => void;
}

export function PromoVideoModal({ open, onClose }: PromoVideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (open) {
      video.currentTime = 0;
      video.muted = false;
      void video.play().catch(() => {});
    } else if (!video.paused) {
      video.pause();
    }
  }, [open]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="qurico — our story film"
      description="Little objects with secrets. Come find yours."
      maxWidthClass="max-w-3xl"
    >
      <div className="overflow-hidden rounded-[12px] bg-iris shadow-card">
        <video
          ref={videoRef}
          src="/video/qurico-ad.mp4"
          poster="/video/qurico-ad-poster.webp"
          controls
          playsInline
          onEnded={onClose}
          className="aspect-video w-full object-cover"
        />
      </div>
    </Modal>
  );
}
