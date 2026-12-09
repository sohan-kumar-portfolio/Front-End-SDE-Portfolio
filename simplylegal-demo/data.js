/* SimplyLegal sample content. Paraphrased for demonstration only, not legal advice.
   Verify any legal wording against official NSW legislation before real use. */
window.PLAINLAW = (() => {
  const m = (text) => ({ mark: text });

  const SOURCES = {
    /* ---- Rent increases ---- */
    'rta-rent': {
      type: 'legislation', label: 'Legislation', jur: 'NSW', cite: 'Current legislation',
      title: 'Residential Tenancies Act 2010 (NSW): rent increases',
      snippet: "A landlord must give at least 60 days' written notice of a rent increase, and rent can be increased only once in any 12 months.",
      why: 'Sets the notice period and how often rent can rise.',
      passage: ['A rent increase cannot take effect unless the landlord has given the tenant at least 60 days’ written notice. ', m('Rent can be increased only once in any 12-month period.'), ' During a fixed-term agreement, an increase is allowed only if the agreement states the amount or the method used to work it out.']
    },
    'guide-rent': {
      type: 'guide', label: 'Guide', jur: 'NSW', cite: '4 min read',
      title: 'Rent increases: what tenants can expect',
      snippet: 'A plain-English walk-through of when rent can go up, how much notice you get, and what to do if the increase seems too high.',
      why: 'Explains the rules in everyday language, with examples.',
      passage: ['Check your agreement first. ', m('Look for a dollar amount or a formula; if there is neither, a fixed-term lease generally cannot be increased part-way through.'), ' Keep your notice letter, because the date on it decides when the increase can start.']
    },
    'tribunal-rent': {
      type: 'tribunal', label: 'Tribunal', jur: 'NSW', cite: 'Case collection',
      title: 'Tribunal decisions: excessive rent increase applications',
      snippet: 'Browse decisions where tenants asked the tribunal to review an increase, grouped by outcome and reasoning.',
      why: 'Shows how the tribunal approaches a request to review an increase.',
      passage: ['Collection summary. ', m('Tenants can ask the tribunal to decide whether an increase is excessive.'), ' The tribunal looks at what comparable properties rent for and any change in the property’s condition or services.']
    },
    'template-rent': {
      type: 'template', label: 'Template', jur: 'NSW', cite: 'Word and PDF',
      title: 'Template: letter asking a landlord to explain a rent increase',
      snippet: 'A fill-in letter with the details you need to include. Takes about five minutes.',
      why: 'A ready-to-send letter if you want the landlord to explain the increase.',
      passage: [m('Dear [Landlord name], I received your notice dated [date] about a rent increase to $[amount]. Please explain how the increase was worked out and where my agreement allows it.'), ' Fill in the brackets and keep a copy.']
    },
    'vic-rent': {
      type: 'legislation', label: 'Legislation', jur: 'VIC', cite: 'Other jurisdiction',
      title: 'Residential Tenancies Act 1997 (Vic): rent increases',
      snippet: 'Different rules apply in Victoria. Change your jurisdiction to see an answer for your state.',
      why: 'Shown because rules differ by state. It is not used in the answer above.',
      passage: [m('Victorian rules on rent increases are different from those in NSW.'), ' Switch your jurisdiction to see an answer for your state.']
    },

    /* ---- Rental bonds ---- */
    'rta-bond': {
      type: 'legislation', label: 'Legislation', jur: 'NSW', cite: 'Current legislation',
      title: 'Residential Tenancies Act 2010 (NSW): rental bonds',
      snippet: "A bond can't be more than four weeks' rent, and it must be paid to the Rental Bond Board rather than kept by the landlord.",
      why: 'Sets the bond cap and where the bond must be held.',
      passage: [m('A landlord cannot require a bond of more than four weeks’ rent.'), ' The bond must be paid to the Rental Bond Board within 10 working days of being received.']
    },
    'guide-bond': {
      type: 'guide', label: 'Guide', jur: 'NSW', cite: '5 min read',
      title: 'Getting your bond back when you move out',
      snippet: 'What a final inspection involves, how to claim your bond, and what to do if you and your landlord disagree.',
      why: 'Walks through moving out and claiming your bond, step by step.',
      passage: [m('Do a final inspection with your landlord or agent and compare it with the condition report from the start of the tenancy.'), ' Both sides then sign the claim so the bond can be released. If you disagree, you can ask the tribunal to decide.']
    },
    'tribunal-bond': {
      type: 'tribunal', label: 'Tribunal', jur: 'NSW', cite: 'Case collection',
      title: 'Tribunal decisions: rental bond disputes',
      snippet: 'Browse decisions about deductions, cleaning and damage claims, grouped by outcome.',
      why: 'Shows how disputes over deductions are decided.',
      passage: ['Collection summary. ', m('Either side can apply to the tribunal when they cannot agree on how a bond is split.'), ' Decisions often turn on the condition report and the photos from the start and end of the tenancy.']
    },
    'template-bond': {
      type: 'template', label: 'Template', jur: 'NSW', cite: 'PDF checklist',
      title: 'Checklist: moving-out inspection and bond claim',
      snippet: 'A printable checklist so you can record the condition of the property before you hand back the keys.',
      why: 'Helps you record the property’s condition, which is the evidence that matters most.',
      passage: [m('Room-by-room list: walls, floors, windows, appliances, cleanliness. Add a date and photo reference for each item.'), ' Both parties keep a signed copy.']
    },

    /* ---- Ending a lease ---- */
    'rta-ending': {
      type: 'legislation', label: 'Legislation', jur: 'NSW', cite: 'Current legislation',
      title: 'Residential Tenancies Act 2010 (NSW): ending a fixed-term lease early',
      snippet: 'For leases of three years or less, the break fee is capped and gets smaller the further into the lease you are.',
      why: 'Sets the break fee scale and the situations where it does not apply.',
      passage: ['For a fixed-term agreement of three years or less, ', m('the break fee is capped: four weeks’ rent in the first quarter of the term, three in the second, two in the third and one in the last.'), ' A tenant is not required to pay it in some situations, such as family violence.']
    },
    'guide-ending': {
      type: 'guide', label: 'Guide', jur: 'NSW', cite: '4 min read',
      title: 'Leaving a lease early: your options',
      snippet: 'Compare asking your landlord to agree, finding a replacement tenant, or giving notice and paying the break fee.',
      why: 'Compares the practical options for leaving early.',
      passage: [m('You can ask your landlord to agree to end the lease, ask about a replacement tenant, or give notice and pay the break fee.'), ' Put any agreement in writing before you move out.']
    },
    'tribunal-ending': {
      type: 'tribunal', label: 'Tribunal', jur: 'NSW', cite: 'Case collection',
      title: 'Tribunal decisions: ending a tenancy early',
      snippet: 'Browse decisions where tenants asked to end an agreement early because of hardship.',
      why: 'Shows when the tribunal has allowed an early end.',
      passage: ['Collection summary. ', m('Tenants can apply to the tribunal to end an agreement early where staying would cause undue hardship.'), ' Decisions explain what evidence was accepted.']
    },
    'template-ending': {
      type: 'template', label: 'Template', jur: 'NSW', cite: 'Word and PDF',
      title: 'Template: notice to end a fixed-term lease early',
      snippet: 'A notice letter with the details to include. Check your dates before sending.',
      why: 'A ready-to-send notice if you decide to leave.',
      passage: [m('I am giving notice that I will end the tenancy at [address] on [date]. I understand the break fee under the agreement is [amount].'), ' Check your dates before sending.']
    },

    /* ---- Repairs ---- */
    'rta-repairs': {
      type: 'legislation', label: 'Legislation', jur: 'NSW', cite: 'Current legislation',
      title: 'Residential Tenancies Act 2010 (NSW): repairs and maintenance',
      snippet: "A landlord must keep the home in a reasonable state of repair, and tenants can arrange urgent repairs if the landlord can't be reached.",
      why: 'Sets the landlord’s duty to maintain the home and the urgent repairs rule.',
      passage: [m('A landlord must keep the premises in a reasonable state of repair.'), ' If an urgent repair is needed and the landlord cannot be reached, the tenant may arrange it and be reimbursed up to a set limit. Urgent repairs include a burst water pipe or a broken toilet.']
    },
    'guide-repairs': {
      type: 'guide', label: 'Guide', jur: 'NSW', cite: '4 min read',
      title: "Getting repairs done: a tenant's checklist",
      snippet: 'How to ask in writing, what to keep, and what to do if nothing happens.',
      why: 'Explains how to ask for repairs and what to do if nothing happens.',
      passage: [m('Ask in writing, describe the problem, and keep a dated copy.'), ' If nothing happens within a reasonable time, send a reminder and then consider applying to the tribunal.']
    },
    'tribunal-repairs': {
      type: 'tribunal', label: 'Tribunal', jur: 'NSW', cite: 'Case collection',
      title: 'Tribunal decisions: repairs not carried out',
      snippet: 'Browse decisions where tenants asked the tribunal to order repairs.',
      why: 'Shows what the tribunal can order and what evidence helped.',
      passage: ['Collection summary. ', m('The tribunal can order a landlord to carry out repairs, or allow the tenant to claim compensation.'), ' Decisions show what evidence helped, such as dated requests and photos.']
    },
    'template-repairs': {
      type: 'template', label: 'Template', jur: 'NSW', cite: 'Word and PDF',
      title: 'Template: repair request letter',
      snippet: 'A short letter you can fill in and send to your landlord or agent.',
      why: 'A ready-to-send repair request.',
      passage: [m('Dear [Landlord name], I am writing to request the following repair at [address]: [describe the problem]. It was first noticed on [date]. Please let me know when it will be fixed.'), ' Attach photos if you can.']
    }
  };

  /* In answers, a string is text and { cite: id } is a numbered citation link. */
  const TOPICS = [
    {
      id: 'rent',
      question: 'Can my landlord increase rent during a fixed-term lease?',
      keywords: ['rent', 'increase', 'raise', 'raising', 'go up', 'fixed term'],
      path: ['Housing', 'Renting a home', 'Rent and bond', 'Rent increases'],
      sources: ['rta-rent', 'guide-rent', 'tribunal-rent', 'template-rent', 'vic-rent'],
      answer: {
        plain: [
          "In NSW, your landlord can only raise the rent during a fixed-term lease if your agreement says by how much, or how the increase is worked out. Even then, rent can go up only once every 12 months, and you must get at least 60 days' written notice. ",
          { cite: 'rta-rent' }, { cite: 'guide-rent' }
        ],
        legal: [
          'Under the Residential Tenancies Act 2010 (NSW), a rent increase during a fixed term is permitted only where the agreement specifies the amount of the increase or the method of calculating it. Rent may be increased no more than once in any 12-month period, and the landlord must give the tenant at least 60 days’ written notice. ',
          { cite: 'rta-rent' },
          ' Where a tenant considers an increase excessive, an application may be made to the tribunal. ',
          { cite: 'tribunal-rent' }
        ]
      },
      steps: [
        "Find the increase amount, or how it's worked out, in your agreement.",
        'Count the days between your notice and the new rent start date.',
        'If it still seems too high, you can ask the tribunal to review it.'
      ],
      related: [
        { q: 'What happens to my bond if I move out?', topic: 'bond' },
        { q: 'Can I end my fixed-term lease early?', topic: 'ending' },
        { q: 'How do I get something repaired at my rental?', topic: 'repairs' }
      ],
      followups: [
        { q: 'How much notice must a landlord give?', kw: ['notice', 'long', 'days', 'much'], a: ["At least 60 days' written notice before the increase takes effect. ", { cite: 'rta-rent' }] },
        { q: 'Can I challenge a rent increase?', kw: ['challenge', 'dispute', 'excessive', 'unfair', 'tribunal', 'high'], a: ['Yes. If you think it is excessive, you can ask the tribunal to review it. It looks at what similar properties rent for. ', { cite: 'tribunal-rent' }] },
        { q: "What if there's no increase clause in my lease?", kw: ['clause', 'agreement', 'says', 'without', 'lease'], a: ['During a fixed term, the landlord generally cannot raise the rent unless the agreement states the amount or how it is worked out. ', { cite: 'rta-rent' }, { cite: 'guide-rent' }] }
      ]
    },
    {
      id: 'bond',
      question: 'What happens to my bond if I move out?',
      keywords: ['bond', 'deposit', 'refund', 'get back', 'deduction', 'deductions', 'move out'],
      path: ['Housing', 'Renting a home', 'Rent and bond', 'Rental bonds'],
      sources: ['rta-bond', 'guide-bond', 'tribunal-bond', 'template-bond'],
      answer: {
        plain: [
          "In NSW, a landlord can't ask for a bond of more than four weeks' rent, and must pay it to the Rental Bond Board within 10 working days. When you move out, you and the landlord agree on how it's split. If you can't agree, either side can ask the tribunal to decide. ",
          { cite: 'rta-bond' }, { cite: 'guide-bond' }, { cite: 'tribunal-bond' }
        ],
        legal: [
          "Under the Residential Tenancies Act 2010 (NSW), a landlord must not require a rental bond exceeding four weeks' rent, and must pay it to the Rental Bond Board within 10 working days of receiving it. ",
          { cite: 'rta-bond' },
          ' Where the parties disagree about the refund of a bond, an application may be made to the tribunal. ',
          { cite: 'tribunal-bond' }
        ]
      },
      steps: [
        'Take dated photos of every room before you hand back the keys.',
        'Use the checklist below to record the property condition.',
        "If you can't agree on the split, you can ask the tribunal to decide."
      ],
      related: [
        { q: 'Can my landlord increase rent during a fixed-term lease?', topic: 'rent' },
        { q: 'Can I end my fixed-term lease early?', topic: 'ending' },
        { q: 'How do I get something repaired at my rental?', topic: 'repairs' }
      ],
      followups: [
        { q: 'How long does the landlord have to lodge my bond?', kw: ['lodge', 'long', 'pay', 'board', 'days'], a: ['Within 10 working days of receiving it, the landlord must pay it to the Rental Bond Board. ', { cite: 'rta-bond' }] },
        { q: 'What if we disagree about deductions?', kw: ['disagree', 'deduction', 'dispute', 'damage', 'clean', 'keep'], a: ['Either side can ask the tribunal to decide. Photos and the condition report from the start and end of your tenancy matter most. ', { cite: 'tribunal-bond' }, { cite: 'template-bond' }] },
        { q: "Can they ask for more than four weeks' rent?", kw: ['more', 'four', 'maximum', 'limit', 'cap'], a: ["No. The bond can't be more than four weeks' rent. ", { cite: 'rta-bond' }] }
      ]
    },
    {
      id: 'ending',
      question: 'Can I end my fixed-term lease early?',
      keywords: ['end', 'leave', 'leaving', 'break', 'early', 'terminate', 'get out'],
      path: ['Housing', 'Renting a home', 'Leases', 'Ending a lease early'],
      sources: ['rta-ending', 'guide-ending', 'tribunal-ending', 'template-ending'],
      answer: {
        plain: [
          "In NSW, you can end a fixed-term lease early, but you may have to pay a break fee. For leases of three years or less the fee is capped by law: four weeks' rent in the first quarter of the lease, down to one week in the last quarter. In some situations, such as family violence, you don't have to pay it. ",
          { cite: 'rta-ending' }, { cite: 'guide-ending' }
        ],
        legal: [
          "Under the Residential Tenancies Act 2010 (NSW), where a tenant ends a fixed-term agreement of three years or less before it expires, the break fee is limited to four weeks' rent in the first quarter of the term, three in the second, two in the third and one in the fourth. ",
          { cite: 'rta-ending' },
          ' A tenant may also apply to the tribunal to end an agreement early on the ground of undue hardship. ',
          { cite: 'tribunal-ending' }
        ]
      },
      steps: [
        'Work out how far through your lease you are, because that sets the fee.',
        'Ask your landlord in writing if they will agree to end it sooner.',
        'Give written notice, and keep a copy, using the template below.'
      ],
      related: [
        { q: 'What happens to my bond if I move out?', topic: 'bond' },
        { q: 'Can my landlord increase rent during a fixed-term lease?', topic: 'rent' },
        { q: 'How do I get something repaired at my rental?', topic: 'repairs' }
      ],
      followups: [
        { q: 'How much is the break fee?', kw: ['fee', 'much', 'cost', 'pay', 'break'], a: ["It's capped: four weeks' rent in the first quarter of the lease, three in the second, two in the third and one in the last quarter. ", { cite: 'rta-ending' }] },
        { q: 'Can I avoid the break fee?', kw: ['avoid', 'without', 'hardship', 'violence', 'domestic', 'free', 'waive'], a: ["In some situations, like family violence, you don't have to pay it. You can also ask the tribunal to end the lease early for undue hardship. ", { cite: 'rta-ending' }, { cite: 'tribunal-ending' }] },
        { q: 'Can I find someone to take over my lease?', kw: ['replacement', 'take', 'transfer', 'someone', 'sublet', 'assign'], a: ['You can ask your landlord about a replacement tenant. Get any agreement in writing. ', { cite: 'guide-ending' }] }
      ]
    },
    {
      id: 'repairs',
      question: 'How do I get something repaired at my rental?',
      keywords: ['repair', 'broken', 'fix', 'mould', 'mold', 'leak', 'heater', 'urgent', 'maintenance', 'burst', 'damaged'],
      path: ['Housing', 'Renting a home', 'Your home', 'Repairs'],
      sources: ['rta-repairs', 'guide-repairs', 'tribunal-repairs', 'template-repairs'],
      answer: {
        plain: [
          "In NSW, your landlord must keep your home in a reasonable state of repair. Ask for repairs in writing and keep a copy. For urgent repairs, like a burst water pipe, you can arrange the repair yourself if you can't reach your landlord, and claim back up to $1,000. ",
          { cite: 'rta-repairs' }, { cite: 'guide-repairs' }
        ],
        legal: [
          'Under the Residential Tenancies Act 2010 (NSW), a landlord must provide and maintain the premises in a reasonable state of repair. ',
          { cite: 'rta-repairs' },
          ' Where an urgent repair is required and the landlord cannot be contacted, the tenant may arrange it and seek reimbursement up to the prescribed limit. ',
          { cite: 'rta-repairs' },
          ' Where repairs are not carried out, an application may be made to the tribunal. ',
          { cite: 'tribunal-repairs' }
        ]
      },
      steps: [
        'Write down the problem, the date you noticed it, and take photos.',
        'Send your landlord or agent a written request and keep a copy.',
        'If nothing happens, send a reminder, then consider the tribunal.'
      ],
      related: [
        { q: 'Can my landlord increase rent during a fixed-term lease?', topic: 'rent' },
        { q: 'What happens to my bond if I move out?', topic: 'bond' },
        { q: 'Can I end my fixed-term lease early?', topic: 'ending' }
      ],
      followups: [
        { q: 'What counts as an urgent repair?', kw: ['urgent', 'emergency', 'burst', 'toilet', 'counts'], a: ['Things like a burst water pipe or a broken toilet. ', { cite: 'rta-repairs' }] },
        { q: 'What if my landlord ignores my request?', kw: ['ignore', 'nothing', 'refuse', 'response', 'tribunal', 'fixed'], a: ['Send a reminder in writing, then consider applying to the tribunal, which can order repairs. ', { cite: 'guide-repairs' }, { cite: 'tribunal-repairs' }] },
        { q: 'How do I ask for a repair?', kw: ['ask', 'request', 'write', 'letter', 'how'], a: ['Ask in writing, describe the problem and keep a dated copy. The template below can help. ', { cite: 'guide-repairs' }, { cite: 'template-repairs' }] }
      ]
    }
  ];

  const TYPE_LABELS = { all: 'All', legislation: 'Legislation', guide: 'Guides', tribunal: 'Tribunal', template: 'Templates' };

  /* Guided flow: steps shown depend on earlier answers. */
  const FLOW = [
    { id: 'issue', title: "What’s happening?", options: [
      { v: 'repairs', label: 'Something is broken at my rental' },
      { v: 'rent', label: 'My rent is going up' },
      { v: 'leave', label: 'I want to leave my rental' }
    ] },
    { id: 'leave', title: 'What do you need to know?', when: (a) => a.issue === 'leave', options: [
      { v: 'ending', label: 'Can I end my lease early?' },
      { v: 'bond', label: 'How do I get my bond back?' }
    ] }
  ];

  const JURISDICTIONS = [
    { v: 'nsw', label: 'New South Wales', available: true },
    { v: 'vic', label: 'Victoria' },
    { v: 'qld', label: 'Queensland' },
    { v: 'sa',  label: 'South Australia' },
    { v: 'wa',  label: 'Western Australia' },
    { v: 'tas', label: 'Tasmania' },
    { v: 'act', label: 'Australian Capital Territory' },
    { v: 'nt',  label: 'Northern Territory' }
  ];

  return { SOURCES, TOPICS, TYPE_LABELS, FLOW, JURISDICTIONS };
})();
