/**
 * Teksten van de homepage (NL + EN). Overgenomen van de oude site (falconrace.be en /en/);
 * de stukken die daar nog niet vertaald waren, zijn bij de overzet vertaald (goedgekeurd door Nick).
 * HTML is toegelaten in velden die met set:html getoond worden (links, nadruk).
 */
import type { Lang } from '../i18n';

type Home = {
  title: string;
  description: string;
  hero: { titleBefore: string; titleHighlight: string; titleAfter: string; text: string; cta: string; badges: [string, string]; imageAlt: string };
  training: { title: string; text: string; cta: string; posterNl: string; posterEn: string };
  medibird: { title: string; logoAlt: string; text: string[]; photoAlt: string };
  partners: { title: string; alts: { stijn: string; medibird: string; billie: string; efrl: string; iffsr: string } };
  falconry: { title: string; intro: string[]; list: string[]; outro: string; cta: string; imageAlt: string };
  origin: { title: string; text: string; cta: string; imageAlt: string };
  timeline: { title: string; text: string; video: string; prev: string; next: string };
  film: { title: string };
  goals: { title: string; intro: string; list: string[]; outro: string; photoAlt: string };
};

export const home: Record<Lang, Home> = {
  nl: {
    title: 'Internationale Falcon Race organisatie',
    description:
      'Falconrace.BE is een vzw en de Belgische tak van Falconrace.cz. We organiseren en ondersteunen roofvogelraces, trainingsdagen en educatieve initiatieven.',
    hero: {
      titleBefore: 'Internationale',
      titleHighlight: 'Falcon Race',
      titleAfter: 'organisatie',
      text:
        'Falconrace.BE is een vzw en de Belgische tak van <a href="https://falconrace.cz/" target="_blank" rel="noopener">Falconrace.cz</a>. We zijn trots lid van het <a href="https://iffsr.com/" target="_blank" rel="noopener">IFFSR</a> (International Federation for Falconry Sport and Racing) en de European Falcon Race League. Onze missie is het behoud en de promotie van valkerij als immaterieel cultureel erfgoed met een moderne kijk en de bescherming van roofvogels en hun leefomgeving. Wij organiseren en ondersteunen roofvogelraces, educatieve initiatieven en samenwerkingen binnen de valkerijgemeenschap.',
      cta: 'Neem contact op',
      badges: ['Logo European Falcon Racing League', 'Logo IFFSR'],
      imageAlt: 'Close-up van een valk',
    },
    training: {
      title: 'Falcon Race Open Trainingsdag',
      text: 'Bedankt voor alle leuke reacties en aanwezigen!',
      cta: 'Schrijf je in!',
      posterNl: 'Affiche van de open trainingsdag (Nederlands)',
      posterEn: 'Affiche van de open trainingsdag (Engels)',
    },
    medibird: {
      title: 'Bedankt aan Medibird!',
      logoAlt: 'Logo Medibird',
      text: [
        'Niet alleen hebben ze onze laatste trainingsdag gesponsord met leuke producten en goodiebags, ook hebben ze onze vrienden uit Tsjechië uit de nood geholpen met een woestijnbuizerd die tijdens de jacht zijn poot heeft gebroken. Zaterdag onder de scanner en zondag een succesvolle operatie zodat ze tijdig hun reis terug naar huis terug konden inzetten. Ze helpen iedereen op elk moment van de dag met een glimlach verder!',
        'Nood aan een gespecialiseerde dierenarts of een preventieve controle? Contacteer hen dan zeker. 👇 <a href="https://www.medibird.be" target="_blank" rel="noopener">www.medibird.be</a>',
      ],
      photoAlt: 'Medibird',
    },
    partners: {
      title: 'Partners',
      alts: {
        stijn: 'Logo Stijn Suy Faunabeheer',
        medibird: 'Logo Medibird',
        billie: 'Logo Billie Branding',
        efrl: 'Logo European Falcon Racing League',
        iffsr: 'Logo IFFSR',
      },
    },
    falconry: {
      title: 'Wat is valkerij en valkerijraces?',
      intro: [
        'Valkerij is een eeuwenoude traditie waarbij roofvogels worden getraind voor de jacht. Falconrace biedt een moderne kijk op deze kunst door wedstrijden te organiseren die dienen als training voor het jachtseizoen en als sociale bijeenkomsten voor valkeniers.',
        'De Telwah-race, uitgevonden door de Arabieren, bestaat uit een rechte sprint:',
      ],
      list: ['400 meter voor valken', '100 meter voor woestijnbuizerds met een loermachine'],
      outro:
        'Deze races zijn een simulatie van de jacht en verbeteren dus de conditie en algemene fysiek van de vogels en zijn dus de ideale voorbereiding op het jachtseizoen.',
      cta: 'Contact opnemen',
      imageAlt: 'Roofvogel tijdens een Falcon Race-activiteit',
    },
    origin: {
      title: 'Hoe is Falcon Race als organisatie ontstaan?',
      text:
        'De oorsprong van roofvogelraces ligt in het Midden-Oosten, waar de Telwah-race werd ontwikkeld als een manier om de snelheid en behendigheid van valken te testen. Later begonnen de Engelsen met georganiseerde races in Vowley. In 2023 waren de Tsjechen de eersten die deze races naar het Europese vasteland brachten. Na meerdere deelnamen van de oprichters van falconrace.be aan deze wedstrijd, hebben ze de Belgische tak opgericht om deze sport verder te promoten en ondersteunen in de Benelux.',
      cta: 'Contact opnemen',
      imageAlt: 'Valkenier met roofvogel bij Falcon Race Belgium',
    },
    timeline: {
      title: 'Falcon Race door de jaren heen',
      text: 'Een impressie van de activiteiten van Falcon Race BE!',
      video: 'Bekijk zeker ook dit filmpje!',
      prev: 'Vorige',
      next: 'Volgende',
    },
    film: { title: 'Filmpje Falconrace.cz & hunting days 2024' },
    goals: {
      title: 'Wat zijn de doelen van Falconrace.be?',
      intro:
        'Falconrace.be wil alle roofvogelhouders en valkeniers helpen en ondersteunen bij het deelnemen aan races en het verbeteren van hun vaardigheden.',
      list: [
        'Organiseren van trainings- en jachtdagen',
        'Begeleiding en deelname aan internationale races in ons team',
        'Promoten en organiseren van falconraces in de Benelux en daarbuiten',
        'Een aanspreekpunt zijn voor geïnteresseerden en startende valkeniers',
      ],
      outro: 'Ben je geïnteresseerd? <a href="#contact">Neem contact met ons op!</a>',
      photoAlt: 'Foto van een Falcon Race-activiteit',
    },
  },
  en: {
    title: 'International Falcon Race organization',
    description:
      'Falconrace.BE is a non-profit organization and the Belgian branch of Falconrace.cz. We organize and support bird of prey races, training days and educational initiatives.',
    hero: {
      titleBefore: 'International',
      titleHighlight: 'Falcon Race',
      titleAfter: 'organization',
      text:
        'Falconrace.BE is a non-profit organization and the Belgian branch of <a href="https://falconrace.cz/" target="_blank" rel="noopener">Falconrace.cz</a>. We are proud members of the <a href="https://iffsr.com/" target="_blank" rel="noopener">IFFSR</a> (International Federation for Falconry Sport and Racing) and the European Falcon Race League. Our mission is to preserve and promote falconry as intangible cultural heritage with a modern outlook, and to protect birds of prey and their habitat. We organize and support bird of prey races, educational initiatives and collaborations within the falconry community.',
      cta: 'Contact us',
      badges: ['European Falcon Racing League logo', 'IFFSR logo'],
      imageAlt: 'Close-up of a falcon',
    },
    training: {
      title: 'Falcon Race Open Training Day',
      text: 'Thank you for all the kind reactions and to everyone who attended!',
      cta: 'Register now!',
      posterNl: 'Poster of the open training day (Dutch)',
      posterEn: 'Poster of the open training day (English)',
    },
    medibird: {
      title: 'Thank you, Medibird!',
      logoAlt: 'Medibird logo',
      text: [
        'Not only did they sponsor our last training day with great products and goodie bags, they also helped out our friends from the Czech Republic with a Harris hawk that broke its leg during the hunt. A scan on Saturday and a successful operation on Sunday, so they could start their journey back home in time. They help everyone at any time of day with a smile!',
        'In need of a specialised vet or a preventive check-up? Be sure to contact them. 👇 <a href="https://www.medibird.be" target="_blank" rel="noopener">www.medibird.be</a>',
      ],
      photoAlt: 'Medibird',
    },
    partners: {
      title: 'Partners',
      alts: {
        stijn: 'Stijn Suy Faunabeheer logo',
        medibird: 'Medibird logo',
        billie: 'Billie Branding logo',
        efrl: 'European Falcon Racing League logo',
        iffsr: 'IFFSR logo',
      },
    },
    falconry: {
      title: 'What is falconry and falconry racing?',
      intro: [
        'Falconry is an ancient tradition where birds of prey are trained for hunting. Falconrace offers a modern approach to this art by organizing competitions that serve as training for the hunting season and as social gatherings for falconers.',
        'The Telwah race, invented by the Arabs, consists of a straight sprint:',
      ],
      list: ['400 meters for falcons', '100 meters for Harris hawks with a lure machine'],
      outro:
        "These races simulate hunting, improving the birds' fitness and overall physical condition, making them the perfect preparation for the hunting season.",
      cta: 'Contact us',
      imageAlt: 'Bird of prey during a Falcon Race activity',
    },
    origin: {
      title: 'How did Falcon Race as an organization originate?',
      text:
        'The origins of bird of prey racing lie in the Middle East, where the Telwah race was developed to test the speed and agility of falcons. Later, the English began organizing races in Vowley. In 2023, the Czechs were the first to introduce these races to mainland Europe. After the founders of Falconrace.BE became regular participants in these competitions, we established the Belgian branch to further promote and support this sport in the Benelux.',
      cta: 'Contact us',
      imageAlt: 'Falconer with a bird of prey at Falcon Race Belgium',
    },
    timeline: {
      title: 'Falcon Race through the years',
      text: 'An impression of the activities of Falcon Race BE!',
      video: 'Be sure to watch this video!',
      prev: 'Previous',
      next: 'Next',
    },
    film: { title: 'Video Falconrace.cz & hunting days 2024' },
    goals: {
      title: 'What are the goals of Falconrace.be?',
      intro:
        'Falconrace.be wants to help and support all bird of prey keepers and falconers in taking part in races and improving their skills.',
      list: [
        'Organizing training and hunting days',
        'Guidance and participation in international races as part of our team',
        'Promoting and organizing falcon races in the Benelux and beyond',
        'Being a point of contact for anyone interested and for beginning falconers',
      ],
      outro: 'Interested? <a href="#contact">Get in touch with us!</a>',
      photoAlt: 'Photo of a Falcon Race activity',
    },
  },
};
