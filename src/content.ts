// All the words on the site live here, so updating the site means editing this one file.

export const profile = {
  name: 'Urvish Trivedi',
  title: 'Robotics Researcher & System Design Engineer',
  headline: 'I build robots and data systems that work in the physical world.',
  summary:
    'PhD in Mechanical Engineering (Robotics) from the University of South Florida. My research covers human-inspired manipulation, haptic teleoperation and assistive robotics. Today I lead inspection robotics at SJUR Solutions in Tampa: LiDAR 3D mapping, drone surveys after hurricanes, multi-modal datasets and self-hosted LLM tools for field inspectors.',
  location: 'Tampa, Florida',
  email: 'udt.innovate@gmail.com',
  links: {
    scholar: 'https://scholar.google.com/citations?user=Eb4PR6YAAAAJ&hl=en',
    linkedin: 'https://www.linkedin.com/in/urvish-trivedi-3b329a86/',
    github: 'https://github.com/udt155',
  },
};

export const focus = [
  'Human-inspired manipulation',
  'Haptic teleoperation',
  'Assistive & rehabilitation robotics',
  '3D mapping / SLAM',
  'Robot learning',
  'Multi-modal datasets',
  'Applied LLM / RAG',
];

export type Project = {
  title: string;
  where: string;
  years: string;
  text: string;
  tags: string[];
  link?: {label: string; href: string};
};

export const projects: Project[] = [
  {
    title: 'LiDAR 3D mapping for building inspection',
    where: 'SJUR Solutions',
    years: '2024 – now',
    text: 'A mobile 3D capture system on iPad Pro / iPhone Pro LiDAR, built on RTAB-Map SLAM. It turns a walk through a house into a point cloud that inspectors can measure point to point and check against design requirements.',
    tags: ['LiDAR', 'RTAB-Map', 'SLAM', 'Point clouds'],
  },
  {
    title: 'Aerial and ground robots for disaster response',
    where: 'SJUR Solutions',
    years: '2024 – now',
    text: 'Drone and ground-robot surveys of homes after Florida hurricanes, giving inspectors fast, complete data for damage assessment and recovery.',
    tags: ['Drones', 'Field robotics', 'Inspection'],
  },
  {
    title: 'Self-hosted RAG for building codes',
    where: 'SJUR Solutions',
    years: '2024 – now',
    text: 'A retrieval-augmented generation system over six mechanical, electrical and structural inspection manuals, with vector search and LLM inference served by vLLM in Docker, so inspectors can ask the codes questions in plain language.',
    tags: ['RAG', 'vLLM', 'Docker', 'Vector DB'],
  },
  {
    title: 'Multi-modal data for AI remote inspection',
    where: 'SJUR Solutions',
    years: '2024 – now',
    text: 'Acquisition and schema design for drone footage, LiDAR scans and job-site video, structured for annotation and computer-vision model training, plus a permit-document dataset for AI plan review.',
    tags: ['Data acquisition', 'Computer vision', 'Datasets'],
  },
  {
    title: 'Human-inspired redundancy resolution',
    where: 'CARRT Lab, USF',
    years: '2016 – 2024',
    text: 'Motion generation for 10 to 13 DOF upper-body robots that moves like a person: Weighted Least Norm with gradient projection, tuned on human joint trajectories. Accepted at IEEE/ASME AIM 2026.',
    tags: ['Motion planning', 'Humanoids', 'OpenSim', 'C++'],
    link: {label: 'IEEE Xplore', href: 'https://ieeexplore.ieee.org/document/11658067'},
  },
  {
    title: 'CARRT motion-capture dataset',
    where: 'CARRT Lab, USF',
    years: '2023',
    text: 'An open whole-body kinematic dataset of activities of daily living, captured on a Vicon system with protocols I designed, published for the robotics community.',
    tags: ['Vicon', 'Open data', 'Biomechanics'],
    link: {label: 'Zenodo', href: 'https://doi.org/10.5281/zenodo.8034000'},
  },
  {
    title: 'Haptic teleoperation of assistive arms',
    where: 'CARRT Lab, USF',
    years: 'PhD research',
    text: 'A Phantom Omni force-feedback stylus driving a 9-DOF wheelchair-mounted robotic arm and the Baxter robot, with collision-aware force feedback and image-based visual servoing.',
    tags: ['Haptics', 'Teleoperation', 'Visual servoing'],
  },
  {
    title: 'Robot learning from human demonstration',
    where: 'CARRT Lab, USF',
    years: 'PhD research',
    text: 'Pose estimation and object recognition with Mask R-CNN, and reinforcement-learning planners for Baxter and a 7-DOF Kinova arm, learning daily-living tasks from people.',
    tags: ['ROS', 'Mask R-CNN', 'Reinforcement learning'],
    link: {label: 'ASME IMECE 2021', href: 'https://doi.org/10.1115/IMECE2021-71643'},
  },
  {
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

export const experience = [
  {
    role: 'System Design Engineer, Inspection Robotics',
    org: 'SJUR Solutions, Tampa FL',
    years: 'Jun 2024 – now',
    text: 'Lead research on robotic construction-site inspection: LiDAR 3D mapping, drone surveys, a secure permit and inspection platform (iOS + Azure) built with Florida counties, data pipelines and dashboards, a RAG assistant over inspection codes, and a knowledge graph of the codebase for faster onboarding.',
  },
  {
    role: 'Graduate Research Assistant',
    org: 'CARRT Lab, University of South Florida',
    years: 'Aug 2016 – May 2024',
    text: 'Rehabilitation and assistive robotics: human-inspired manipulation for 10–13 DOF robots, Vicon and IMU motion capture, haptic teleoperation, Mask R-CNN and RL on Baxter and Kinova, and VR/AR on Oculus, HoloLens and Magic Leap.',
  },
  {
    role: 'Mechanical Engineering Intern',
    org: 'TE Connectivity, North Carolina',
    years: 'Summer 2015',
    text: 'Failure analysis, IEC-standard testing, and Ansys thermal and structural modeling of high-voltage cable components.',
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
  {value: '13 DOF', label: 'humanlike arm motion'},
  {value: '2', label: 'best-paper and editor awards'},
];
