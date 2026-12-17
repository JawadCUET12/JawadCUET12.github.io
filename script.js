{
  // ---- Content: edit these arrays to update the site ----
  const figures = [
    ['62', 'citations'],
    ['4', 'h-index'],
    ['10', 'papers since 2021'],
    ['~50%', 'AWS cost cut by indexing'],
    ['15 min', 'intraday capacity feed, every location'],
  ];

  // start/end as decimal years on the 2019–2026 axis
  const jobs = [
    {
      role: 'Full Stack Developer, Damage Inspection Portal',
      org: 'Hertz · Des Plaines, IL', dates: 'Nov 2024 – Nov 2025', start: 2024.83, end: 2025.9,
      points: [
        'Built FastAPI backend services and React/TypeScript features for vehicle inspection and repair, on mobile and desktop.',
        'Connected photo uploads and inspection findings to vendor referrals, repair estimates and purchase orders, with Databricks for data processing.',
        'Added ticket audit history and JWT-based access permissions; automated workflows that cut manual intervention by 25%.',
      ],
      tags: ['FastAPI', 'Databricks', 'React', 'TypeScript', 'Docker', 'Kubernetes'],
    },
    {
      role: 'Full Stack Developer, CapGuard fleet capacity',
      org: 'Hertz · Bannockburn, IL', dates: 'Apr 2022 – Nov 2024', start: 2022.25, end: 2024.83,
      points: [
        'Built and corrected the fleet metrics behind rental pricing for about 500 location groups, from Python and C++ calculations to the charts.',
        'Helped launch an intraday feed refreshing capacity every 15 minutes, from a six-airport pilot to every location.',
        'Cut AWS costs about 50% with indexing; fixed a daylight-saving-time bug in metric charts; ran production releases for two years.',
        'Rebuilt the Qt/C++ frontend in React on a two-person team.',
      ],
      tags: ['Python', 'C++', 'PostgreSQL', 'Athena', 'CloudWatch', 'React'],
    },
    {
      role: 'Graduate Research Assistant, computer vision',
      org: 'BASE Lab, Southern Illinois University', dates: 'Jan 2020 – Dec 2021', start: 2020, end: 2021.95,
      points: [
        'Built and evaluated YOLO, Faster R-CNN and SSD detectors, above 95% accuracy on evaluation targets.',
        'Optimized inference to about 7 ms for real-time analytics.',
      ],
      tags: ['PyTorch', 'YOLO', 'Faster R-CNN', 'pandas'],
    },
    {
      role: 'Management Trainee, IT Officer',
      org: 'Sanmar Properties · Bangladesh', dates: 'Jun – Dec 2019', start: 2019.42, end: 2019.95,
      points: ['Supported ERP and business intelligence rollouts across supply chain, HR and finance.'],
      tags: ['ERP', 'BI'],
    },
  ];

  const pubs = [
    { y: 2026, t: 'PrivEdge-VLM', v: 'Computers (MDPI)', d: 'Privacy-preserving vision-language models on edge devices.' },
    { y: 2026, t: 'RAI-CoS', v: 'Computers (MDPI)' },
    { y: 2026, t: 'OASIS', v: 'IEEE DCOSS 2026' },
    { y: 2026, t: 'VMBES', v: 'IEEE SysCon 2026' },
    { y: 2025, t: 'MAVREN', v: 'Engineering Applications of Artificial Intelligence', c: 17, d: 'Also available as an SSRN preprint.' },
    { y: 2025, t: 'MMTF-DES: a fusion of multimodal transformer models for desire, emotion and sentiment analysis of social media data', v: 'Neurocomputing' },
    { y: 2023, t: 'DDM: study of deer detection and movement using deep learning techniques', v: 'ISADS 2023' },
    { y: 2021, t: 'Deep learning technologies to mitigate deer-vehicle collisions', v: 'Springer book chapter', c: 7, d: 'YOLOv5 detector reaching 99.3% mAP@0.5 at 30 fps.' },
  ];

  const cards = [
    { t: 'Helpo', s: 'Peer-to-peer help marketplace', d: 'Connects people who need a hand with skilled helpers. Second prize ($500) at SIU’s Saluki Pitch competition.',
      l: [['Source', 'https://github.com/JawadCUET12/helpo-mern'], ['SIU story', 'https://blog.news.siu.edu/20210121-siu-students-win-national-recognition-for-entrepreneurship/']] },
    { t: 'Dan Brother Gaming', s: 'Creator toolkit · private preview', d: 'Video ideas, thumbnails, soundtracks and community replies for a gaming channel.',
      l: [['Preview', 'https://dan-brother-gaming.eageragate16.chatgpt.site']] },
    { t: 'Aabha', s: 'Storefront', d: 'A storefront preview hosted on GitHub Pages.', l: [['GitHub', 'https://github.com/JawadCUET12/aabha-storefront']] },
    { t: 'Fantasy XI Soccer', s: 'Side project', d: 'Pick and compare a best XI of all time.', l: [['GitHub', 'https://github.com/JawadCUET12/Fantasy-XI-Soccer']] },
    { t: 'Disaster tweet dashboard', s: 'SIU coursework', d: 'Classifies disaster tweets at 82% accuracy, with a live dashboard in Dash, Tweepy and MySQL.',
      l: [['GitHub', 'https://github.com/JawadCUET12/SIU-Twitter-Analytics']] },
    { t: 'DigiEstate Ventures', s: 'Real-estate venture · in progress', d: 'An LLC in its early days.', l: [] },
  ];

  const edu = [
    ['MBA, data science concentration', 'Belhaven University', 'Started Oct 2026'],
    ['MS Computer Science', 'Southern Illinois University Carbondale · GPA 3.92', 'Dec 2021'],
    ['BS Computer Science and Engineering', 'Chittagong University of Engineering and Technology', 'Dec 2017'],
  ];

  const skills = [
    ['Backend and data', 'Python, FastAPI, Node.js, C++, SQL, PostgreSQL, Databricks, Kafka'],
    ['Cloud and DevOps', 'AWS (Lambda, S3, Athena, Glue, CloudWatch), Docker, Kubernetes, Terraform, Jenkins'],
    ['Frontend', 'React, TypeScript, dashboards in Dash, Power BI and Tableau'],
    ['ML and evaluation', 'PyTorch, TensorFlow, YOLO, Faster R-CNN, model evaluation'],
  ];

  const certs = [
    'IBM Python for Data Science, AI and Development (2023)',
    'IBM Introduction to Data Engineering (2023)',
    'Agile Foundation (2022)',
    'Intermediate R (2020)',
    'Claude 101, and Building with the Claude API (2026)',
  ];

  // ---- Rendering ----
  const $ = id => document.getElementById(id);
  const A0 = 2019, A1 = 2026;
  const pct = x => ((x - A0) / (A1 - A0)) * 100;

  $('figs').innerHTML = figures.map(([n, l]) => `<div class="fig"><b>${n}</b><span>${l}</span></div>`).join('');

  $('jobs').innerHTML = jobs.map(j => `
    <li class="job">
      <div class="span" aria-hidden="true"><i style="left:${pct(j.start)}%;width:${pct(j.end) - pct(j.start)}%"></i></div>
      <div class="jobhead"><h3>${j.role}</h3><p>${j.org} · <time>${j.dates}</time></p></div>
      <ul>${j.points.map(p => `<li>${p}</li>`).join('')}</ul>
      <p class="chips">${j.tags.map(t => `<span>${t}</span>`).join('')}</p>
    </li>`).join('');

  const years = [...new Set(pubs.map(p => p.y))];
  $('pubs').innerHTML = years.map(y => `
    <div class="year"><h3>${y}</h3><ul>${pubs.filter(p => p.y === y).map(p => `
      <li><p class="pt">${p.t}</p><p class="pv">${p.v}${p.c ? ` · ${p.c} citations` : ''}</p>${p.d ? `<p class="pd">${p.d}</p>` : ''}</li>`).join('')}
    </ul></div>`).join('');

  $('cards').innerHTML = cards.map(c => `
    <article class="card"><h3>${c.t}</h3><p class="cs">${c.s}</p><p>${c.d}</p>
    ${c.l.length ? `<p class="actions">${c.l.map(([n, u]) => `<a href="${u}">${n}</a>`).join('')}</p>` : ''}</article>`).join('');

  $('edu').innerHTML = edu.map(([d, s, w]) => `<li><b>${d}</b><span>${s}</span><time>${w}</time></li>`).join('');
  $('skills').innerHTML = skills.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  $('certs').innerHTML = certs.map(c => `<li>${c}</li>`).join('');
  $('year').textContent = new Date().getFullYear();

  // ---- Drone flies the survey path ----
  const path = $('flight'), drone = $('drone');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (path && drone && !still) {
    const len = path.getTotalLength(), dur = 16000;
    let t0 = null;
    const step = ts => {
      t0 ??= ts;
      const k = ((ts - t0) % dur) / dur;
      const p = path.getPointAtLength(len * k);
      drone.setAttribute('transform', `translate(${p.x} ${p.y})`);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}
