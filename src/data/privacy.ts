export const PRIVACY_CONTROLLER = 'Simone Zanardo (Zanardo DEV)';

// Contatto per le richieste privacy. Per usare un'email: { label: 'nome@esempio.it', url: 'mailto:nome@esempio.it' }
export const PRIVACY_CONTACT = {
  label: 'LinkedIn',
  url: 'https://www.linkedin.com/in/simone-zanardo-122b0b148/',
};

interface PrivacyContent {
  title: string;
  updated: string;
  controllerLabel: string;
  contactLabel: string;
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
}

export const privacy: Record<'en' | 'it', PrivacyContent> = {
  it: {
    title: 'Informativa sulla privacy',
    updated: 'Ultimo aggiornamento: 24 dicembre 2026',
    controllerLabel: 'Titolare del trattamento',
    contactLabel: 'Contatto',
    sections: [
      {
        heading: 'Che cos\'è questo sito',
        paragraphs: [
          'Questo è un portfolio personale. Il ristorante, la fotografa e la fumetteria sono attività inventate: ordini, prenotazioni e richieste non hanno effetti reali, non viene addebitato nulla e non viene spedito nulla.',
          'I moduli però funzionano davvero e inviano un\'email a scopo dimostrativo. Se vuoi solo provarli, puoi usare dati di fantasia.',
        ],
      },
      {
        heading: 'Quali dati vengono trattati',
        list: [
          'Dati che scrivi nei moduli: a seconda della demo, nome, email, indirizzo, messaggio e dettagli dell\'ordine o della prenotazione.',
          'Statistiche di visita: pagine viste, provenienza, paese, tipo di dispositivo e browser, raccolte in forma aggregata con Vercel Web Analytics, senza cookie.',
          'Dati tecnici: l\'indirizzo IP e le informazioni del browser, che vengono trasmessi ai server che forniscono il sito e i suoi contenuti.',
        ],
      },
      {
        heading: 'Perché e su quale base',
        paragraphs: [
          'I dati dei moduli servono solo a mostrare il funzionamento della demo e a gestire l\'email che ne deriva. Statistiche e dati tecnici servono a far funzionare il sito e a capire come viene usato. La base giuridica è il legittimo interesse del titolare (art. 6.1.f GDPR) a presentare e mantenere il proprio portfolio.',
          'Compilare i moduli è facoltativo. I dati non vengono venduti, usati per pubblicità o per decisioni automatizzate.',
        ],
      },
      {
        heading: 'Servizi esterni',
        paragraphs: ['Per funzionare, il sito usa questi fornitori, che ricevono i dati necessari al loro servizio:'],
        list: [
          'Vercel: hosting e statistiche.',
          'EmailJS: invio delle email dei moduli, che arrivano nella casella di posta del titolare e possono generare una conferma automatica all\'indirizzo che hai indicato.',
          'Google Sheets: menu e catalogo delle demo (riceve l\'indirizzo IP).',
          'Unsplash e Transparent Textures: immagini e sfondi (ricevono l\'indirizzo IP).',
        ],
      },
      {
        heading: 'Trasferimenti fuori dall\'UE',
        paragraphs: [
          'Alcuni di questi fornitori possono trattare i dati fuori dallo Spazio Economico Europeo, anche negli Stati Uniti, secondo le garanzie descritte nelle rispettive informative.',
        ],
      },
      {
        heading: 'Per quanto tempo',
        paragraphs: [
          'Le email generate dalle demo vengono cancellate entro 3 mesi dalla ricezione, o prima se lo chiedi. Statistiche e dati tecnici sono conservati dai fornitori secondo i loro tempi.',
        ],
      },
      {
        heading: 'Cookie',
        paragraphs: [
          'Il sito non usa cookie propri, né di profilazione, e per questo non mostra un banner. Il carrello della demo resta solo in memoria e si svuota quando ricarichi o chiudi la pagina.',
        ],
      },
      {
        heading: 'I tuoi diritti',
        paragraphs: [
          'Puoi chiedere di accedere ai tuoi dati, correggerli, cancellarli, limitarne l\'uso o opporti al trattamento, scrivendo al contatto indicato sopra. Puoi anche presentare un reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).',
        ],
      },
    ],
  },
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: 24 December 2026',
    controllerLabel: 'Data controller',
    contactLabel: 'Contact',
    sections: [
      {
        heading: 'What this site is',
        paragraphs: [
          'This is a personal portfolio. The restaurant, the photographer and the comic store are fictional: orders, bookings and requests have no real effect, nothing is charged and nothing is shipped.',
          'The forms do work, however, and send an email for demonstration purposes. If you only want to try them, feel free to use made-up details.',
        ],
      },
      {
        heading: 'What data is processed',
        list: [
          'Data you type in the forms: depending on the demo, name, email, address, message and order or booking details.',
          'Visit statistics: pages viewed, referrer, country, device type and browser, collected in aggregate form with Vercel Web Analytics, without cookies.',
          'Technical data: your IP address and browser information, which are sent to the servers that deliver the site and its content.',
        ],
      },
      {
        heading: 'Why, and on what basis',
        paragraphs: [
          'Form data is only used to show how the demo works and to handle the resulting email. Statistics and technical data are used to run the site and understand how it is used. The legal basis is the controller\'s legitimate interest (Art. 6.1.f GDPR) in presenting and maintaining their portfolio.',
          'Filling in the forms is optional. Data is not sold, used for advertising or used for automated decisions.',
        ],
      },
      {
        heading: 'External services',
        paragraphs: ['The site relies on these providers, which receive the data needed for their service:'],
        list: [
          'Vercel: hosting and statistics.',
          'EmailJS: delivery of the form emails, which arrive in the controller\'s mailbox and may trigger an automatic confirmation to the address you entered.',
          'Google Sheets: menu and catalog of the demos (receives your IP address).',
          'Unsplash and Transparent Textures: images and backgrounds (receive your IP address).',
        ],
      },
      {
        heading: 'Transfers outside the EU',
        paragraphs: [
          'Some of these providers may process data outside the European Economic Area, including in the United States, under the safeguards described in their own privacy policies.',
        ],
      },
      {
        heading: 'How long data is kept',
        paragraphs: [
          'Emails generated by the demos are deleted within 3 months of receipt, or earlier if you ask. Statistics and technical data are kept by the providers according to their own retention periods.',
        ],
      },
      {
        heading: 'Cookies',
        paragraphs: [
          'The site sets no cookies of its own and no profiling cookies, which is why there is no banner. The demo cart is only kept in memory and is emptied when you reload or close the page.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You can ask to access, correct or delete your data, restrict its use or object to its processing, using the contact above. You can also lodge a complaint with the Italian data protection authority (www.garanteprivacy.it) or the authority in your country.',
        ],
      },
    ],
  },
};
