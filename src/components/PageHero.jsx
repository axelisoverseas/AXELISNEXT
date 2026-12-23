import React from 'react';
import Image from 'next/image';
import s from './PageHero.module.css';

/** Navy page header with a photo. The photo sits beside the text on large screens and behind it on small ones. */
export default function PageHero({ photo, alt = '', at = '50% 50%', children }) {
  return (
    <section className={s.hero}>
      <div className={s.photo}>
        <Image src={photo} alt={alt} fill priority sizes="(min-width: 1024px) 56vw, 100vw" style={{ objectPosition: at }} />
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className={s.copy}>{children}</div>
      </div>
    </section>
  );
}
