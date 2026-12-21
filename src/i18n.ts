/**
 * Tweetaligheid (NL standaard op /, EN op /en/).
 * Teksten van de homepage staan in src/content/home.ts; hier alleen de vaste interface-teksten.
 */
export type Lang = 'nl' | 'en';
export const langs: Lang[] = ['nl', 'en'];

/** Taal afleiden uit het pad: alles onder /en/ is Engels. */
export const langFromPath = (path: string): Lang => (/^\/en(\/|$)/.test(path) ? 'en' : 'nl');

/** Pad in de gevraagde taal, bv. path('/privacy/', 'en') → '/en/privacy/' */
export const localePath = (path: string, lang: Lang) => (lang === 'en' ? `/en${path === '/' ? '/' : path}` : path);

/** Zelfde pagina in de andere taal (voor de taalknop en hreflang) */
export const switchPath = (path: string, to: Lang) => {
  const base = path.replace(/^\/en(?=\/|$)/, '') || '/';
  return localePath(base, to);
};

export const ui = {
  nl: {
    htmlLang: 'nl-BE',
    ogLocale: 'nl_BE',
    skip: 'Naar de inhoud',
    menu: 'Menu',
    mainNav: 'Hoofdmenu',
    toHome: 'naar de homepage',
    langLabel: 'Taal',
    otherLang: 'View this website in English',
    nav: [
      { label: 'Home', href: '#home' },
      { label: 'Valkerij', href: '#valkerij' },
      { label: 'Falcon Race', href: '#falcon' },
      { label: "Foto's", href: '#fotos' },
      { label: 'Sponsors', href: '#sponsors' },
      { label: 'Contact', href: '#contact' },
    ],
    footer: {
      follow: (n: string) => `Volg ons op ${n}`,
      privacy: 'Privacyverklaring',
      cookies: 'Cookie-instellingen',
      madeBy: 'Website laten maken door Billie Branding',
      contactTitle: 'Contact',
    },
    form: {
      subject: 'Contactformulier Falcon Race',
      name: 'Naam',
      namePh: 'Je naam',
      email: 'E-mailadres',
      emailPh: 'Je e-mailadres',
      message: 'Bericht',
      messagePh: 'Je bericht',
      privacy: ['Ik ga akkoord met de verwerking van mijn gegevens volgens de ', 'privacyverklaring', '.'],
      honeypot: 'Laat dit veld leeg',
      send: 'Verzenden',
      sending: 'Bezig met verzenden…',
      success: 'Bericht verzonden! We nemen snel contact met je op.',
      error: 'Er ging iets mis.',
      retry: ' Probeer het opnieuw of mail ons rechtstreeks.',
    },
    gallery: { dialog: 'Foto vergroot', close: 'Sluiten', prev: 'Vorige foto', next: 'Volgende foto' },
    embed: {
      notice: (kind: string, provider: string) =>
        `Deze ${kind} komt van ${provider}. Als je de ${kind} laadt, krijgt ${provider} gegevens zoals je IP-adres en kan ${provider} cookies plaatsen.`,
      more: 'Meer info in onze',
      privacy: 'privacyverklaring',
      load: (kind: string) => `${kind === 'video' ? 'Video' : kind === 'kaart' ? 'Kaart' : 'Inhoud'} laden`,
      open: (provider: string) => `Bekijk op ${provider}`,
      kinds: { video: 'video', kaart: 'kaart', inhoud: 'inhoud' } as Record<string, string>,
    },
    thanks: {
      title: 'Bedankt',
      okTitle: 'Bedankt voor je bericht',
      okText: 'We nemen zo snel mogelijk contact met je op.',
      errTitle: 'Er ging iets mis',
      errText: 'Je bericht kon niet verzonden worden. Mail ons rechtstreeks via',
      back: 'Terug naar de homepage',
    },
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_GB',
    skip: 'Skip to content',
    menu: 'Menu',
    mainNav: 'Main menu',
    toHome: 'to the homepage',
    langLabel: 'Language',
    otherLang: 'Bekijk deze website in het Nederlands',
    nav: [
      { label: 'Home', href: '#home' },
      { label: 'Falconry', href: '#valkerij' },
      { label: 'Falcon Race', href: '#falcon' },
      { label: 'Pictures', href: '#fotos' },
      { label: 'Sponsors', href: '#sponsors' },
      { label: 'Contact', href: '#contact' },
    ],
    footer: {
      follow: (n: string) => `Follow us on ${n}`,
      privacy: 'Privacy statement',
      cookies: 'Cookie settings',
      madeBy: 'Website by Billie Branding',
      contactTitle: 'Contact',
    },
    form: {
      subject: 'Contact form Falcon Race (EN)',
      name: 'Name',
      namePh: 'Your name',
      email: 'Email address',
      emailPh: 'Your email address',
      message: 'Message',
      messagePh: 'Your message',
      privacy: ['I agree to the processing of my data in accordance with the ', 'privacy statement', '.'],
      honeypot: 'Leave this field empty',
      send: 'Send',
      sending: 'Sending…',
      success: 'Message sent! We will get back to you soon.',
      error: 'Something went wrong.',
      retry: ' Please try again or email us directly.',
    },
    gallery: { dialog: 'Enlarged photo', close: 'Close', prev: 'Previous photo', next: 'Next photo' },
    embed: {
      notice: (kind: string, provider: string) =>
        `This ${kind} is hosted by ${provider}. If you load the ${kind}, ${provider} receives data such as your IP address and may place cookies.`,
      more: 'More info in our',
      privacy: 'privacy statement',
      load: (kind: string) => `Load ${kind}`,
      open: (provider: string) => `Watch on ${provider}`,
      kinds: { video: 'video', kaart: 'map', inhoud: 'content' } as Record<string, string>,
    },
    thanks: {
      title: 'Thank you',
      okTitle: 'Thank you for your message',
      okText: 'We will get back to you as soon as possible.',
      errTitle: 'Something went wrong',
      errText: 'Your message could not be sent. Please email us directly at',
      back: 'Back to the homepage',
    },
  },
};

/** Foutmeldingen van /api/contact */
export const apiErrors = {
  nl: {
    limit: 'Je hebt net al een bericht verstuurd. Probeer het binnen een minuut opnieuw.',
    invalid: 'Ongeldige aanvraag.',
    fields: 'Vul je naam, een geldig e-mailadres en je bericht in.',
    privacy: 'Gelieve akkoord te gaan met de privacyverklaring.',
    setup: 'Het formulier is nog niet volledig ingesteld.',
    spam: 'De spamcontrole is mislukt.',
    send: 'Je bericht kon niet verzonden worden.',
  },
  en: {
    limit: 'You just sent a message. Please try again in a minute.',
    invalid: 'Invalid request.',
    fields: 'Please enter your name, a valid email address and your message.',
    privacy: 'Please agree to the privacy statement.',
    setup: 'The form has not been fully set up yet.',
    spam: 'The spam check failed.',
    send: 'Your message could not be sent.',
  },
};
