'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Expand, X } from 'lucide-react'
import type { Lang } from '@/lib/business'

export function Portrait({ l, hero = false }: { l: Lang; hero?: boolean }) {
  const viewer = useRef<HTMLDialogElement>(null)
  const src = hero ? '/images/siddhanti-throne.jpg' : '/images/siddhanti-temple.jpg'
  const alt = hero
    ? l === 'en'
      ? 'Pandith Srikanth Siddhanti seated on the ceremonial throne at Sri Guru Brundavana Jyothishya Peetham'
      : 'శ్రీ గురు బృందావన జ్యోతిష్య పీఠంలో సింహాసనంపై పండిట్ శ్రీకాంత్ సిద్ధాంతి గారు'
    : l === 'en'
      ? 'Pandith Srikanth Siddhanti at the temple'
      : 'ఆలయంలో పండిట్ శ్రీకాంత్ సిద్ధాంతి గారు'
  return (
    <>
      <button
        type="button"
        className="portraitOpen"
        aria-haspopup="dialog"
        aria-label={l === 'en' ? 'View full photo of ' + alt : alt + ' పూర్తి చిత్రం చూడండి'}
        onClick={() => viewer.current?.showModal()}
      >
        <Image
          src={src}
          alt={alt}
          width={720}
          height={1026}
          quality={88}
          loading={hero ? 'eager' : 'lazy'}
          fetchPriority={hero ? 'high' : undefined}
          sizes={
            hero
              ? '(max-width: 760px) min(76vw, 320px), (max-width: 1120px) 36vw, 400px'
              : '(max-width: 760px) min(90vw, 440px), 440px'
          }
        />
        <span aria-hidden>
          <Expand size={17} />
        </span>
      </button>
      <dialog
        ref={viewer}
        className="portraitViewer"
        aria-label={alt}
        onClick={(e) => {
          if (e.target === e.currentTarget) viewer.current?.close()
        }}
      >
        <button
          type="button"
          aria-label={l === 'en' ? 'Close photo' : 'చిత్రాన్ని మూసివేయండి'}
          onClick={() => viewer.current?.close()}
        >
          <X />
        </button>
        <Image unoptimized src={src} alt={alt} width={720} height={1026} />
      </dialog>
    </>
  )
}
