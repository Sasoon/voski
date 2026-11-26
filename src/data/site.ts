export const site = {
  name: 'Voski Music Studio',
  shortName: 'Voski',
  url: 'https://voskimusicstudio.com.au',
  description:
    'Voski Music Studio is a music school based in Lindfield and Chatswood. We offer private string lessons for all ages and levels.',
  locations: ['Lindfield', 'Chatswood'],
  phone: '0419 338 983',
  phoneHref: 'tel:+61419338983',
  email: 'admin@voskimusicstudio.com.au',
  founder: 'Alvart Apoyan',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61561920575562',
    instagram: 'https://www.instagram.com/voskimusicstudio',
    youtube: 'https://www.youtube.com/@voskimusicstudio',
  },
  brevoFormAction:
    'https://bb882023.sibforms.com/serve/MUIFAF0CeJYN2qprpE3XeT2-ounr90L5Q8YLRi3eYioLMl4XgOphShKYFmFgTZ88d9t6HXhqfrrv_cahCBtMDn5qu-Ld_h6HI_ho91jfVbhz_VsKw1Uibv65PG9-iT3ehkgmkBtIUL4SjvIJAJf5KaqrwEfH_IvPuUJxs9YxE-gDMnU0HJyC6mPPhMREGZTqDY09-5IghyEfWdI4',
} as const;

export interface NavLink {
  name: string;
  href: string;
}

/** Main navigation, in the original order. "Contact" shows as the header button on desktop. */
export const nav: NavLink[] = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Education', href: '/education' },
  { name: 'Events', href: '/events' },
  { name: 'Book a musician', href: '/book-a-musician' },
  { name: 'Contact', href: '/contact' },
  { name: 'FAQs', href: '/faq' },
  { name: 'Media', href: '/media' },
];

/** Footer links, as on the original site. */
export const footerNav: NavLink[][] = [
  [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ],
  [
    { name: 'FAQs', href: '/faq' },
    { name: 'Education', href: '/education' },
    { name: 'Events', href: '/events' },
  ],
];
