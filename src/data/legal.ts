import type { LegalSection } from './types';

export const legal: Record<'terminos' | 'privacidad', LegalSection[]> = {
  terminos: [
    {
      title: { es: "Identificación", en: "Identification" },
      blocks: [
        {
          type: "p",
          text: { es: "KorvixTec es una agencia de desarrollo de software con domicilio en Trujillo, La Libertad, Perú. Puedes escribirnos a korvixtech31@gmail.com para cualquier consulta relacionada con estos términos.", en: "KorvixTec is a software development agency based in Trujillo, La Libertad, Peru. You can write to korvixtech31@gmail.com with any question about these terms." }
        }
      ]
    },
    {
      title: { es: "Uso del sitio", en: "Use of the site" },
      blocks: [
        {
          type: "p",
          text: { es: "El contenido de este sitio es informativo. Te comprometes a usarlo de forma lícita, sin intentar vulnerar su seguridad, alterar su funcionamiento ni utilizarlo para enviar información falsa o maliciosa.", en: "The content of this site is informational. You agree to use it lawfully, without attempting to breach its security, disrupt its operation or use it to send false or malicious information." }
        }
      ]
    },
    {
      title: { es: "Cotizaciones y precios", en: "Quotes and prices" },
      blocks: [
        {
          type: "p",
          text: { es: "Los precios mostrados en el sitio y en el cotizador inteligente son precios de partida («desde»), expresados en soles (S/), y pueden no incluir impuestos. No constituyen una oferta vinculante y pueden cambiar sin aviso previo.", en: "Prices shown on the site and in the smart quote tool are starting prices (“from”), expressed in soles (S/), and may not include taxes. They are not a binding offer and may change without notice." }
        },
        {
          type: "p",
          text: { es: "El presupuesto final se define en una propuesta escrita, según el alcance, la complejidad, las integraciones y los plazos acordados con cada cliente.", en: "The final budget is defined in a written proposal, based on the scope, complexity, integrations and timelines agreed with each client." }
        }
      ]
    },
    {
      title: { es: "Contratación de servicios", en: "Hiring services" },
      blocks: [
        {
          type: "p",
          text: { es: "Cada proyecto se formaliza mediante una propuesta aceptada o un contrato que detalla entregables, cronograma, forma de pago, garantía y soporte. Ante cualquier diferencia, prevalece lo pactado en dicho documento.", en: "Each project is formalized through an accepted proposal or contract detailing deliverables, schedule, payment terms, warranty and support. In case of any difference, that document prevails." }
        },
        {
          type: "p",
          text: { es: "Los pagos se realizan por avances: cada uno corresponde a una etapa del proyecto y sus montos y fechas figuran en la propuesta. Los cambios de alcance se cotizan por separado.", en: "Payments are made by milestones: each one matches a project stage, with amounts and dates set in the proposal. Scope changes are quoted separately." }
        },
        {
          type: "p",
          text: { es: "El software entregado tiene una garantía de 3 meses, contados desde la entrega, que cubre sin costo la corrección de errores de lo desarrollado. No cubre funciones nuevas, cambios hechos por terceros ni fallas de servicios externos.", en: "Delivered software has a 3-month warranty from the delivery date, covering the correction of errors in what we developed at no cost. It does not cover new features, changes made by third parties or failures of external services." }
        }
      ]
    },
    {
      title: { es: "Propiedad intelectual", en: "Intellectual property" },
      blocks: [
        {
          type: "p",
          text: { es: "La marca, el logotipo, los textos y el diseño de este sitio pertenecen a KorvixTec. Las fotografías provienen de bancos de imágenes con licencia de uso libre.", en: "The brand, logo, copy and design of this site belong to KorvixTec. Photographs come from image libraries with free-use licenses." }
        },
        {
          type: "p",
          text: { es: "La titularidad del software desarrollado para un cliente se transfiere según lo establecido en su contrato, una vez cancelado el importe total.", en: "Ownership of software developed for a client is transferred as set out in its contract, once the full amount has been paid." }
        }
      ]
    },
    {
      title: { es: "Responsabilidad", en: "Liability" },
      blocks: [
        {
          type: "p",
          text: { es: "Procuramos que la información del sitio sea correcta y esté actualizada, pero no garantizamos la ausencia de errores ni la disponibilidad ininterrumpida del sitio. No somos responsables por enlaces a sitios de terceros.", en: "We strive to keep the information on the site correct and up to date, but we do not guarantee it is error-free or that the site is always available. We are not responsible for links to third-party sites." }
        }
      ]
    },
    {
      title: { es: "Modificaciones", en: "Changes" },
      blocks: [
        {
          type: "p",
          text: { es: "Podemos actualizar estos términos en cualquier momento. La versión vigente es siempre la publicada en esta página, con su fecha de actualización.", en: "We may update these terms at any time. The current version is always the one published on this page, with its update date." }
        }
      ]
    },
    {
      title: { es: "Ley aplicable", en: "Governing law" },
      blocks: [
        {
          type: "p",
          text: { es: "Estos términos se rigen por las leyes de la República del Perú. Cualquier controversia se someterá a los jueces y tribunales de Trujillo, salvo norma imperativa distinta.", en: "These terms are governed by the laws of the Republic of Peru. Any dispute will be submitted to the courts of Trujillo, unless a mandatory rule provides otherwise." }
        }
      ]
    }
  ],
  privacidad: [
    {
      title: { es: "Responsable del tratamiento", en: "Data controller" },
      blocks: [
        {
          type: "p",
          text: { es: "KorvixTec, con domicilio en Trujillo, La Libertad, Perú, es responsable del tratamiento de los datos que nos facilitas. Contacto: korvixtech31@gmail.com.", en: "KorvixTec, based in Trujillo, La Libertad, Peru, is responsible for processing the data you provide. Contact: korvixtech31@gmail.com." }
        }
      ]
    },
    {
      title: { es: "Datos que recopilamos", en: "Data we collect" },
      blocks: [
        {
          type: "p",
          text: { es: "Solo pedimos lo necesario para atenderte:", en: "We only ask for what we need to serve you:" }
        },
        {
          type: "li",
          text: { es: "Nombre, empresa, correo y teléfono que ingresas en los formularios.", en: "Name, company, email and phone you enter in the forms." }
        },
        {
          type: "li",
          text: { es: "Servicios de interés, presupuesto estimado y descripción de tu proyecto.", en: "Services of interest, estimated budget and project description." }
        },
        {
          type: "li",
          text: { es: "Datos técnicos básicos de navegación (animación de entrada ya vista, guardada en tu propio navegador).", en: "Basic technical browsing data (opening animation already seen, stored in your own browser)." }
        }
      ]
    },
    {
      title: { es: "Finalidad", en: "Purpose" },
      blocks: [
        {
          type: "p",
          text: { es: "Usamos tus datos para responder tu solicitud, preparar cotizaciones y propuestas, coordinar reuniones y, solo si lo autorizas, enviarte novedades sobre nuestros servicios.", en: "We use your data to answer your request, prepare quotes and proposals, schedule meetings and, only if you authorize it, send you news about our services." }
        }
      ]
    },
    {
      title: { es: "Base legal y consentimiento", en: "Legal basis and consent" },
      blocks: [
        {
          type: "p",
          text: { es: "El tratamiento se basa en el consentimiento que otorgas al marcar la casilla de aceptación en nuestros formularios, y en la ejecución de las medidas precontractuales que solicitas.", en: "Processing is based on the consent you give by ticking the acceptance box in our forms, and on carrying out the pre-contractual steps you request." }
        }
      ]
    },
    {
      title: { es: "Conservación", en: "Retention" },
      blocks: [
        {
          type: "p",
          text: { es: "Conservamos tus datos mientras sea necesario para atender tu solicitud o mantener la relación comercial, y luego por los plazos que exija la ley.", en: "We keep your data as long as needed to handle your request or maintain the business relationship, and then for the periods required by law." }
        }
      ]
    },
    {
      title: { es: "Compartición con terceros", en: "Sharing with third parties" },
      blocks: [
        {
          type: "p",
          text: { es: "No vendemos ni cedemos tus datos. Solo los compartimos con proveedores que nos prestan servicios (por ejemplo, correo o alojamiento), bajo acuerdos de confidencialidad, o cuando una autoridad lo requiera legalmente.", en: "We do not sell or transfer your data. We only share it with providers that serve us (for example, email or hosting), under confidentiality agreements, or when legally required by an authority." }
        },
        {
          type: "p",
          text: { es: "Los formularios usan Google reCAPTCHA para evitar envíos automáticos. Google recibe datos técnicos de tu navegador, como la dirección IP, y puede usar cookies, según su política de privacidad (policies.google.com/privacy) y sus condiciones (policies.google.com/terms).", en: "Our forms use Google reCAPTCHA to prevent automated submissions. Google receives technical data from your browser, such as the IP address, and may use cookies, under its privacy policy (policies.google.com/privacy) and terms (policies.google.com/terms)." }
        }
      ]
    },
    {
      title: { es: "Seguridad", en: "Security" },
      blocks: [
        {
          type: "p",
          text: { es: "Aplicamos medidas técnicas y organizativas razonables para proteger tu información contra accesos no autorizados, pérdida o alteración.", en: "We apply reasonable technical and organizational measures to protect your information against unauthorized access, loss or alteration." }
        }
      ]
    },
    {
      title: { es: "Tus derechos", en: "Your rights" },
      blocks: [
        {
          type: "p",
          text: { es: "Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición (ARCO), así como revocar tu consentimiento, escribiendo a korvixtech31@gmail.com con el asunto «Datos personales». Responderemos en los plazos legales.", en: "You can exercise your rights of access, rectification, cancellation and objection (ARCO), and withdraw your consent, by writing to korvixtech31@gmail.com with the subject \"Personal data\". We will reply within the legal deadlines." }
        },
        {
          type: "p",
          text: { es: "Si consideras que tus derechos no fueron atendidos, puedes acudir a la Autoridad Nacional de Protección de Datos Personales.", en: "If you believe your rights were not respected, you may contact the National Authority for Personal Data Protection." }
        }
      ]
    },
    {
      title: { es: "Cookies y almacenamiento local", en: "Cookies and local storage" },
      blocks: [
        {
          type: "p",
          text: { es: "Este sitio no usa cookies publicitarias. Durante tu visita guardamos en tu navegador un dato técnico para no repetir la animación de entrada; se borra al cerrar la pestaña. Si cambias entre modo claro y oscuro, guardamos esa preferencia. Si usas el asistente, lo que escribes puede enviarse a un proveedor de inteligencia artificial para generar la respuesta, así que no compartas datos sensibles en el chat.", en: "This site does not use advertising cookies. During your visit we store one technical value in your browser so the opening animation does not repeat; it is cleared when you close the tab. If you switch between light and dark mode, we store that preference. If you use the assistant, what you type may be sent to an artificial intelligence provider to generate the reply, so do not share sensitive data in the chat." }
        }
      ]
    },
    {
      title: { es: "Cambios en esta política", en: "Changes to this policy" },
      blocks: [
        {
          type: "p",
          text: { es: "Podemos actualizar esta política. Publicaremos cualquier cambio en esta página con su nueva fecha de actualización.", en: "We may update this policy. Any change will be published on this page with its new update date." }
        }
      ]
    }
  ]
};
