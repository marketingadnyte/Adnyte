export interface ResponsiveMediaAsset {
  src: string;
  srcSet: string;
  fallbackSrc: string;
  width: number;
  height: number;
  blurDataUrl: string;
}

export const LOGO_MEDIA = {
  src: '/images/adnyte-logo-256.webp',
  srcSet: '/images/adnyte-logo-256.webp 256w, /images/adnyte-logo-512.webp 512w',
  fallbackSrc: '/assets/aistudio/ADNYTE_2059cf6a.png',
  width: 256,
  height: 256,
} as const;

export const MEDIA = {
  hero: {
    src: '/images/hero-960.webp',
    srcSet: '/images/hero-640.webp 640w, /images/hero-960.webp 960w, /images/hero-1376.webp 1376w',
    fallbackSrc: '/src/assets/images/hero_architectural_studio_1798627358563.jpg',
    width: 1376,
    height: 768,
    blurDataUrl:
      'data:image/webp;base64,UklGRoQAAABXRUJQVlA4IHgAAACQAwCdASoYAA0ALq10ul0jKSkpCQCsS0gABddQWFNrJeK4e9VgAP5p58vGB6Md1Tj3qx2UnLqmVZV9YqB0wo2IPZOecUJP/Tn0fSux4v9+XYXkk3kFK7mVNiDJBQTTd8itz3qy6rb78Z0vtLHn63OeqEpHHn5AAAA=',
  },
  restaurant: {
    src: '/images/restaurant-800.webp',
    srcSet: '/images/restaurant-480.webp 480w, /images/restaurant-800.webp 800w, /images/restaurant-1200.webp 1200w',
    fallbackSrc: '/src/assets/images/work_restaurant_editorial_1798627359596.jpg',
    width: 1200,
    height: 896,
    blurDataUrl:
      'data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAADQBACdASoYABIAPuloqVCpJaOiqAqpIB0JaQAAJ/r8fMkaQp+guGzENrU09QKKAAD+x2Sb26tn0kc6J7Wo7TZgHGbHvm39sAThVq7YCFcLFYuur4kx47FR4jnGMdSvXOr0UED0lsdtZmk9ZaDwUzIDExdtUvtifvqoHdLkUJ9Eh6yog6xmoL8fVRRgmOn6X76klTFBAFV+NylhzZdqSy+DmmRVPgtPR1JgteooAopjtZlreENLrgpBPOAAAA==',
  },
  realestate: {
    src: '/images/realestate-800.webp',
    srcSet: '/images/realestate-480.webp 480w, /images/realestate-800.webp 800w, /images/realestate-1200.webp 1200w',
    fallbackSrc: '/src/assets/images/work_realestate_architecture_1798627359772.jpg',
    width: 1200,
    height: 896,
    blurDataUrl:
      'data:image/webp;base64,UklGRsQAAABXRUJQVlA4ILgAAADwBACdASoYABIAPulqrVGpJaQiqAgBIB0JaQAD5Yjt/5e4qwPXYrrY9mXwf1yOO4AAyybiUZ70Xpn6hAcHU+145H1vXleoxpA21x7Tymfu3dc5uEKxwG9QiPoQ4Vjhktovjpt3zVhcz6qus9DPnC+DD/AUDnDR0Y0hWq/5cfp/ohosU0xju8vFv37Oahiy53fnzVq4b3ZllpJsJ6UEJtOWFPIVw9BdEjpfEQ80wJPHttplVhfAAAAA',
  },
  education: {
    src: '/images/education-800.webp',
    srcSet: '/images/education-480.webp 480w, /images/education-800.webp 800w, /images/education-1200.webp 1200w',
    fallbackSrc: '/src/assets/images/work_education_editorial_1798627359889.jpg',
    width: 1200,
    height: 896,
    blurDataUrl:
      'data:image/webp;base64,UklGRtQAAABXRUJQVlA4IMgAAAAQBQCdASoYABIAPulqqVCpJaOiqAqpIB0JaQAD5qi5oSNKxGZ/xOoeDYzlu7fx20YAAP7fd+vkcF/cnY0Yz1GWNfDRZkqu713SL3VfkSjsAFxHiHpGY8lfeGHuU/OjRz16FGbog8ZqA80FIwuErTTZ6eZmWesrBECzSQDbQztWOFAp2IaiDc9ZuahsH0WiPhbjSnM9NqdCxm+Zta5lkEjNU7V4G7IwD2x5kEQ7sFHp8HseRdxDc7jMNAvQEXvUeEIHkDaJ0AAAAA==',
  },
  identity: {
    src: '/images/identity-800.webp',
    srcSet: '/images/identity-480.webp 480w, /images/identity-800.webp 800w, /images/identity-1200.webp 1200w',
    fallbackSrc: '/src/assets/images/work_brand_identity_1798627361336.jpg',
    width: 1200,
    height: 896,
    blurDataUrl:
      'data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAAAwBQCdASoYABIAPuloqk4pJqOiMBgIASAdCWkAAC51/1fE4MB/qTaHSRDca+cklD42AAD+lY2+tv7J7V1oaW1sPEkt6iwzvYB8RsR239zFt4BWX4devTifvcuFGHwpJpHGhWURWa/6tz07o6NAAAAA',
  },
  campaign: {
    src: '/images/campaign-800.webp',
    srcSet: '/images/campaign-480.webp 480w, /images/campaign-800.webp 800w, /images/campaign-1200.webp 1200w',
    fallbackSrc: '/src/assets/images/work_social_campaign_1798627362211.jpg',
    width: 1200,
    height: 896,
    blurDataUrl:
      'data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAAAQBQCdASoYABIAPulmq1ApJSOiqAqpIB0JaQAAKh7mj6GYCrwzJurVxxaeqpEdahZYAPuSbZBgHpbXg4w/ldwfnf8vqySY1r9BD4zPWaIAEI+u8It0ABknqwGtlYWvPlBdv3Odp2n/nj1W/JGaE7YxLCmpTudRLQ04oF9LTPAAnAm8CvBxBEJ9yrovrxk19goPcSqRfJ7/o7/YJAAAAA==',
  },
} satisfies Record<string, ResponsiveMediaAsset>;
