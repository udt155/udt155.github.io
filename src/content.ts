// All the words on the site live here, so updating the site means editing this one file.

export const profile = {
  name: 'Urvish Trivedi',
  title: 'AI & Robotics Researcher · System Design Engineer',
  headline: 'Robots that learn. AI that moves.',
  summary:
    'I build robots and the AI that drives them: robots that learn to move from people, perception that turns LiDAR and video into 3D understanding, and self-hosted LLM systems that put expert knowledge in the field. PhD in Robotics from the University of South Florida; now leading robotics and AI for field inspection at SJUR Solutions.',
  location: 'Tampa, Florida',
  email: 'udt.innovate@gmail.com',
  links: {
    scholar: 'https://scholar.google.com/citations?user=Eb4PR6YAAAAJ&hl=en',
    linkedin: 'https://www.linkedin.com/in/urvish-trivedi-3b329a86/',
    github: 'https://github.com/udt155',
  },
};

export const focus = [
  'Robotics & physical AI',
  'Robot learning',
  'Computer vision & 3D perception',
  'LLMs & RAG',
  'Multi-modal datasets',
  'Human-inspired manipulation',
  'Haptics & teleoperation',
];

export type Project = {
  slug: string;
  title: string;
  where: string;
  years: string;
  text: string;
  tags: string[];
  link?: {label: string; href: string};
};

export const projects: Project[] = [
  {
    slug: 'lidar-mapping',
    title: 'AI-ready 3D mapping for building inspection',
    where: 'SJUR Solutions',
    years: '2024 – now',
    text: 'A mobile 3D capture system on iPad Pro / iPhone Pro LiDAR, built on RTAB-Map SLAM. It turns a walk through a house into a point cloud that inspectors can measure point to point and check against design requirements.',
    tags: ['LiDAR', 'RTAB-Map', 'SLAM', 'Point clouds'],
  },
  {
    slug: 'disaster-response',
    title: 'Drones and ground robots for disaster response',
    where: 'SJUR Solutions',
    years: '2024 – now',
    text: 'Drone and ground-robot surveys of homes after Florida hurricanes, giving inspectors fast, complete data for damage assessment and recovery.',
    tags: ['Drones', 'Field robotics', 'Inspection'],
  },
  {
    slug: 'rag-building-codes',
    title: 'Self-hosted LLM assistant for building codes',
    where: 'SJUR Solutions',
    years: '2024 – now',
    text: 'A retrieval-augmented generation system over six mechanical, electrical and structural inspection manuals, with vector search and LLM inference served by vLLM in Docker, so inspectors can ask the codes questions in plain language.',
    tags: ['RAG', 'vLLM', 'Docker', 'Vector DB'],
  },
  {
    slug: 'multimodal-data',
    title: 'Training data for AI remote inspection',
    where: 'SJUR Solutions',
    years: '2024 – now',
    text: 'Acquisition and schema design for drone footage, LiDAR scans and job-site video, structured for annotation and computer-vision model training, plus a permit-document dataset for AI plan review.',
    tags: ['Data acquisition', 'Computer vision', 'Datasets'],
  },
  {
    slug: 'redundancy-resolution',
    title: 'Human-inspired redundancy resolution',
    where: 'CARRT Lab, USF',
    years: '2016 – 2024',
    text: 'Motion generation for 10 to 13 DOF upper-body robots that moves like a person: Weighted Least Norm with gradient projection, tuned on human joint trajectories. Accepted at IEEE/ASME AIM 2026.',
    tags: ['Motion planning', 'Humanoids', 'OpenSim', 'C++'],
    link: {label: 'IEEE Xplore', href: 'https://ieeexplore.ieee.org/document/11658067'},
  },
  {
    slug: 'mocap-dataset',
    title: 'CARRT motion-capture dataset',
    where: 'CARRT Lab, USF',
    years: '2023',
    text: 'An open whole-body kinematic dataset of activities of daily living, captured on a Vicon system with protocols I designed, published for the robotics community.',
    tags: ['Vicon', 'Open data', 'Biomechanics'],
    link: {label: 'Zenodo', href: 'https://doi.org/10.5281/zenodo.8034000'},
  },
  {
    slug: 'haptic-teleoperation',
    title: 'Haptic teleoperation of assistive arms',
    where: 'CARRT Lab, USF',
    years: 'PhD research',
    text: 'A Phantom Omni force-feedback stylus driving a 9-DOF wheelchair-mounted robotic arm and the Baxter robot, with collision-aware force feedback and image-based visual servoing.',
    tags: ['Haptics', 'Teleoperation', 'Visual servoing'],
  },
  {
    slug: 'learning-from-demonstration',
    title: 'Robot learning from human demonstration',
    where: 'CARRT Lab, USF',
    years: 'PhD research',
    text: 'Pose estimation and object recognition with Mask R-CNN, and reinforcement-learning planners for Baxter and a 7-DOF Kinova arm, learning daily-living tasks from people.',
    tags: ['ROS', 'Mask R-CNN', 'Reinforcement learning'],
    link: {label: 'ASME IMECE 2021', href: 'https://doi.org/10.1115/IMECE2021-71643'},
  },
  {
    slug: 'haptic-sleeves',
    title: 'Musical haptic sleeves',
    where: 'CARRT Lab, USF',
    years: '2019',
    text: 'Wearable vibrotactile sleeves with bone-conduction actuators that turn music into touch for people with hearing impairment.',
    tags: ['Wearables', 'Haptics', 'Accessibility'],
    link: {label: 'ACM PETRA 2019', href: 'https://doi.org/10.1145/3316782.3316796'},
  },
];

export type Publication = {
  authors: string;
  title: string;
  venue: string;
  year: number;
  href?: string;
  note?: string;
};

export const publications: {group: string; items: Publication[]}[] = [
  {
    group: 'Journal articles',
    items: [
      {
        authors: 'Trivedi, U., Alqasemi, R., & Dubey, R.',
        title: 'CARRT – Motion Capture Data for Robotic Human Upper Body Model',
        venue: 'Sensors, 23(20), 8354',
        year: 2023,
        href: 'https://doi.org/10.3390/s23208354',
      },
      {
        authors: 'Trivedi, U., Menychtas, D., Alqasemi, R., & Dubey, R.',
        title: 'Biomimetic Approaches for Human Arm Motion Generation: Literature Review and Future Directions',
        venue: 'Sensors, 23(8), 3912',
        year: 2023,
        href: 'https://doi.org/10.3390/s23083912',
        note: "Editor's Choice 2024",
      },
    ],
  },
  {
    group: 'Conference papers',
    items: [
      {
        authors: 'Trivedi, U., Menychtas, D., Alqasemi, R., & Dubey, R.',
        title: 'Human-Inspired Redundancy Resolution for Upper-Limb Robotics Using Phase-Dominant Performance Criteria',
        venue: 'IEEE/ASME AIM 2026, Genova, Italy',
        year: 2026,
        href: 'https://ieeexplore.ieee.org/document/11658067',
      },
      {
        authors: 'Frey, Z., Vo, N., Maithreya, V., Mota, T., Trivedi, U., Alqasemi, R., & Dubey, R.',
        title: 'Live Audiovisual Remote Assistance System (LARAS) for Persons with Visual Impairments',
        venue: 'FCRAR 2023, University of South Florida',
        year: 2023,
      },
      {
        authors: 'Trivedi, U., Ghulam, M., & Frey, Z.',
        title: 'Multimodal Data Collection Methods of Consumer Neuromarketing',
        venue: 'ICHITA and IT Forum Conference 2022',
        year: 2022,
        note: 'Best Student Paper',
      },
      {
        authors: 'Trivedi, U., Alqasemi, R., & Dubey, R.',
        title: 'Robot Learning From Human Demonstration of Activities of Daily Living (ADL) Tasks',
        venue: 'ASME IMECE 2021',
        year: 2021,
        href: 'https://doi.org/10.1115/IMECE2021-71643',
      },
      {
        authors: 'Habha, L., Trivedi, U., Alqasemi, R., & Dubey, R.',
        title: 'Autonomous Wheelchair Indoor-Outdoor Navigation System through Accessible Routes',
        venue: 'ACM PETRA 2021, Corfu, Greece',
        year: 2021,
      },
      {
        authors: 'Trivedi, U., Alqasemi, R., & Dubey, R.',
        title: 'Wearable Musical Haptic Sleeves for People with Hearing Impairment',
        venue: 'ACM PETRA 2019, Rhodes, Greece',
        year: 2019,
        href: 'https://doi.org/10.1145/3316782.3316796',
      },
      {
        authors: 'Trivedi, U., McDonnough, J., Shamsi, M., Ochoa, A. I., Braynen, A., Krukauskas, C., Alqasemi, R., & Dubey, R.',
        title: 'A Wearable Device for Assisting Persons with Vision Impairment',
        venue: 'ASME IMECE 2017, Tampa, FL',
        year: 2017,
      },
    ],
  },
  {
    group: 'Book chapters',
    items: [
      {
        authors: 'Hazarika, B. B., Trivedi, U., Dahiya, H., Nandwani, N., & Gupta, A.',
        title: 'COVID-19-Related Predictions Using NER on News Headlines',
        venue: 'Handbook of Research on Machine Learning Techniques for Pattern Recognition and Information Security, IGI Global',
        year: 2021,
      },
    ],
  },
  {
    group: 'Datasets',
    items: [
      {
        authors: 'Trivedi, U.',
        title: 'CARRT – Motion Capture Data for Robotic Human Upper Body Model (v1)',
        venue: 'Zenodo',
        year: 2023,
        href: 'https://doi.org/10.5281/zenodo.8034000',
      },
    ],
  },
];

export type Job = {
  role: string;
  org: string;
  years: string;
  summary: string;
  groups: {title?: string; points: string[]}[];
};

export const experience: Job[] = [
  {
    role: 'System Design Engineer, Inspection Robotics',
    org: 'SJUR Solutions, Tampa FL',
    years: 'Jun 2024 – now',
    summary:
      'I lead research on robotic systems for construction-site inspection across Florida, and the data, AI and software that turn what the robots capture into decisions inspectors can act on.',
    groups: [
      {
        title: 'Robotics and 3D perception',
        points: [
          'Built a computer-vision system for 3D structural mapping of homes with iPad Pro / iPhone Pro LiDAR on RTAB-Map SLAM, producing point clouds inspectors can view in 3D, measure point to point, and check for compliance.',
          'Deployed and managed drones and ground robots for residential inspections and post-hurricane disaster surveys, giving inspectors fast data for damage assessment and recovery.',
        ],
      },
      {
        title: 'Data and AI',
        points: [
          'Leading acquisition and structuring of a multi-modal dataset (drone footage, LiDAR scans, contractor and inspector video from active job sites) for annotation and computer-vision training in AI remote inspection.',
          'Sourced and structured contractor permit documents into a ground-truth dataset for an AI plan-review pipeline.',
          'Designed and deployed a RAG system over six mechanical, electrical and structural inspection manuals: vector-database schema, embeddings, self-hosted LLM inference on vLLM in Docker, and per-user access control.',
          'Turned the company codebase into a knowledge graph with Graphify and built a natural-language query interface that shortens onboarding for new engineers.',
        ],
      },
      {
        title: 'Platform and people',
        points: [
          'Partnered with several Florida counties to design a secure, permit-centric inspection platform with an iOS front end and an Azure back end.',
          'Integrated county government APIs for permit, contractor and jurisdiction data, and designed the MySQL schema and queries behind the inspector dashboard and mobile app.',
          'Ran research with customers, contractors, inspectors and municipal commissioners, and turned field feedback into product and system design decisions from requirements through delivery.',
        ],
      },
    ],
  },
  {
    role: 'Graduate Research Assistant',
    org: 'CARRT Lab, University of South Florida',
    years: 'Aug 2016 – May 2024',
    summary:
      'Eight years of rehabilitation and assistive robotics research: humanlike motion for high-DOF arms, haptic teleoperation, robot learning, and VR/AR, from algorithms to hardware.',
    groups: [
      {
        title: 'Humanlike manipulation for 10–13 DOF robots',
        points: [
          'Designed, implemented and tested manipulation algorithms inspired by human behaviour, covering trajectory optimization and coordinated upper-body control.',
          'Developed a Weighted Least Norm / gradient projection planner that generates joint trajectories closely matching human ones.',
          'Built a 10-DOF human upper-body model with C++, OpenSim 4.1 and MATLAB.',
          'Led Vicon motion-capture data acquisition and published the open CARRT dataset on Zenodo, after prototyping IMU-based body tracking.',
          'Built behaviours for grasping, pick and place, reorientation, door opening, bimanual manipulation, and visual and tactile servoing.',
        ],
      },
      {
        title: 'Haptic teleoperation',
        points: [
          'Built Phantom Omni force-feedback teleoperation for a 9-DOF wheelchair-mounted arm and the Baxter robot.',
          'Implemented collision-aware force feedback combined with image-based visual servoing (IBVS, SIFT).',
          'Modelled human-inspired grasp-force profiles from daily-living demonstrations using Baxter’s joint torque sensing.',
        ],
      },
      {
        title: 'Robot learning and perception',
        points: [
          'Published research on robot learning from human demonstration of activities of daily living.',
          'Human pose estimation and object recognition with Mask R-CNN, and reinforcement-learning planning on Baxter and a 7-DOF Kinova arm, in ROS with C++ and Python.',
        ],
      },
      {
        title: 'VR, AR and wearables',
        points: [
          'Developed VR/AR applications for iPad, Oculus, HoloLens and Magic Leap, with MongoDB for data.',
          'Designed and tuned haptic feedback for Oculus interaction tasks such as simulated painting and sweeping.',
          'Built vibrotactile musical sleeves for people with hearing impairment (ACM PETRA 2019).',
        ],
      },
    ],
  },
  {
    role: 'Mechanical Engineering Intern',
    org: 'TE Connectivity, North Carolina',
    years: 'Summer 2015',
    summary: 'Reliability engineering for high-voltage cable components.',
    groups: [
      {
        points: [
          'Reverse-engineered cable clamps and blocks to find failure modes and improve reliability under high voltage.',
          'Ran mechanical and electromechanical tests to IEC standards and developed new test methods.',
          'Modelled oil-filled terminations, connectors and cables thermally and structurally in Ansys Workbench.',
          'Applied tolerance analysis and FEA to refine designs and support GD&T drawings.',
        ],
      },
    ],
  },
];

export const education = [
  {degree: 'PhD, Mechanical Engineering (Robotics)', school: 'University of South Florida', year: '2024'},
  {degree: 'MS, Mechanical Engineering', school: 'University of South Florida', year: '2015'},
  {degree: 'BE, Mechanical Engineering', school: 'University of Mumbai', year: '2012'},
];

export const awards = [
  {name: "Editor's Choice Article, MDPI Sensors", year: '2024'},
  {name: 'Best Student Research Paper, ICHITA and IT Forum', year: '2022'},
  {name: 'NSF PETRA Doctoral Consortium Award', year: '2021'},
  {name: 'NSF PETRA Doctoral Consortium Award', year: '2019'},
  {name: 'International Travel Grant, USF Office of Graduate Studies', year: '2019'},
];

export const skills = [
  {group: 'Robotics', items: ['ROS', 'Gazebo', 'Motion planning', 'Visual servoing', 'Force/torque sensing', 'Haptics', 'Vicon', 'OpenSim']},
  {group: 'Perception & AI', items: ['PyTorch', 'Keras', 'Mask R-CNN', 'Reinforcement learning', 'LiDAR', 'RTAB-Map / SLAM', 'RAG', 'vLLM', 'Ollama']},
  {group: 'Software & data', items: ['C++', 'Python', 'C#', 'Unity', 'SQL', 'Docker', 'Git', 'VR / AR']},
  {group: 'Mechanical', items: ['SolidWorks', 'Creo', 'CATIA', 'GD&T', 'Ansys FEA', 'MATLAB']},
];

export const highlights = [
  {value: '8 yrs', label: 'robotics research at USF'},
  {value: '11', label: 'papers, chapters and datasets'},
  {value: 'Robots × AI', label: 'manipulation, learning and perception'},
  {value: '2', label: 'best-paper and editor awards'},
];

/** "Now": what I'm working on at the moment. Edit freely; keep it to 2-4 items. */
export const nowUpdated = 'December 2026';
export const now: {status: string; title: string; text: string; href?: string}[] = [
  {
    status: 'In progress',
    title: 'Reinforcement learning coursework',
    text: 'Working through RL from the ground up: bandits, Markov decision processes, Q-learning and policy gradients, with an eye on how robots learn new skills.',
  },
  {
    status: 'Up next',
    title: 'Learning by Reward, a write-up series',
    text: 'Turning my RL notes into public write-ups on how robots, and brains, learn from trial, error and reward.',
    href: '#writing',
  },
  {
    status: 'Ongoing',
    title: 'AI for field inspection at SJUR',
    text: 'Multi-modal datasets, 3D mapping and self-hosted LLM tools that help inspectors make faster, better calls.',
  },
];

/** Write-up series. Posts themselves live in src/posts/*.md (see src/posts/README.md). */
export const series = {
  slug: 'learning-by-reward',
  title: 'Learning by Reward',
  tagline: 'Reinforcement learning, the way brains learn.',
  text: 'A series I am writing in public while I work through my reinforcement learning coursework: the ideas, the math and the code, and how each one connects to the way people learn and to robots that learn by doing.',
  planned: [
    'Why reward? The brain’s teaching signal',
    'Explore or exploit: multi-armed bandits',
    'Markov decision processes: a language for choices',
    'Temporal-difference learning and Q-learning',
    'Policy gradients: learning to act directly',
    'From simulation to a real robot',
  ],
};
