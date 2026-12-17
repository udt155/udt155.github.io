// The long form of each project, shown on its own page (#work/<slug>).
// Everything here comes from Urvish's resumes and papers; edit freely.

export type Detail = {
  when: string;
  role: string;
  stack: string[];
  flowTitle: string;
  flow: {name: string; text: string}[];
  problem: string[];
  built: {lead: string; text: string; points?: string[]}[];
  why: string[];
};

export const details: Record<string, Detail> = {
  'lidar-mapping': {
    when: '2024 – now',
    role: 'Lead system design engineer: designed and built the capture and mapping system',
    stack: ['LiDAR (iPad Pro / iPhone Pro)', 'RTAB-Map', 'SLAM', 'Point clouds', 'iOS', 'Azure'],
    flowTitle: 'From a walk-through to a measurable 3D model',
    flow: [
      {name: 'Capture', text: 'Inspector walks the house with a LiDAR iPad or iPhone'},
      {name: 'SLAM', text: 'RTAB-Map tracks the device and fuses each scan'},
      {name: 'Point cloud', text: 'A full 3D model of rooms and structure'},
      {name: 'Measure', text: 'Point-to-point distances on the model'},
      {name: 'Verify', text: 'Compare the as-built structure to the requirements'},
    ],
    problem: [
      'Building inspections in Florida depend on an inspector being on site, looking at the structure and taking measurements by hand. That is slow, it leaves little record behind, and it is hard to check later.',
      'Phones and tablets with LiDAR are now common on job sites, so the question was whether one walk through a house could produce a 3D record good enough to measure from and verify against design and compliance requirements.',
    ],
    built: [
      {
        lead: 'A SLAM-based capture pipeline.',
        text: 'Built on RTAB-Map (Real-Time Appearance-Based Mapping), the system tracks the device as it moves and fuses LiDAR depth into one consistent map of each room and the structure around it.',
      },
      {
        lead: 'Point-cloud models inspectors can use.',
        text: 'The output is a point cloud that inspectors can open, view in full 3D, and measure point to point between any two places on the model.',
      },
      {
        lead: 'Geometric verification.',
        text: 'Measurements on the model let an inspector check the as-built structure against design and compliance requirements, and keep the scan as a record of what was there.',
      },
    ],
    why: [
      'A scan replaces a page of hand measurements with a model that anyone on the team can revisit, and it is the foundation for the remote and AI-assisted inspection work that followed.',
    ],
  },
  'disaster-response': {
    when: '2024 – now',
    role: 'Deployed and managed the drone and ground-robot fleet for field surveys',
    stack: ['Drones', 'Ground robots', 'Aerial imaging', 'Field operations'],
    flowTitle: 'A post-hurricane survey',
    flow: [
      {name: 'Plan', text: 'Choose homes and areas to survey after a storm'},
      {name: 'Fly and drive', text: 'Drones and ground robots collect imagery'},
      {name: 'Inspect', text: 'Residential condition captured end to end'},
      {name: 'Report', text: 'Data goes to inspectors for assessment'},
    ],
    problem: [
      'Florida is hurricane-prone. After a storm, many homes need to be assessed quickly, often where access is difficult or unsafe for people on foot.',
    ],
    built: [
      {
        lead: 'Aerial and ground robotic surveys.',
        text: 'Deployed and managed drones and ground robots for thorough residential inspections and for post-hurricane disaster surveys.',
      },
      {
        lead: 'Data for rapid assessment.',
        text: 'The surveys give inspectors complete, consistent data to support fast damage assessment and recovery decisions.',
      },
    ],
    why: [
      'Robots get the first look at a site sooner and more safely, and the footage they collect also feeds the multi-modal dataset behind AI remote inspection.',
    ],
  },
  'rag-building-codes': {
    when: '2024 – now',
    role: 'Designed the schema and built and deployed the system',
    stack: ['RAG', 'vLLM', 'Docker', 'Vector database', 'Embeddings', 'Access control'],
    flowTitle: 'How a question gets answered',
    flow: [
      {name: 'Manuals', text: 'Six mechanical, electrical and structural manuals'},
      {name: 'Embed', text: 'Unstructured text chunked into a vector database'},
      {name: 'Retrieve', text: 'The passages closest to the question'},
      {name: 'Generate', text: 'A self-hosted LLM on vLLM writes the answer'},
      {name: 'Inspector', text: 'Plain-language answers, per-user access'},
    ],
    problem: [
      'Inspectors work from long government construction and compliance manuals. Finding the one clause that applies to what they are looking at takes time, and the documents are unstructured.',
      'The answers had to stay in-house, so sending the manuals to a public chatbot was not an option.',
    ],
    built: [
      {
        lead: 'A knowledge base from unstructured documents.',
        text: 'Defined the vector-database schema and embedding structure for six government inspection manuals covering mechanical, electrical and structural work.',
      },
      {
        lead: 'Self-hosted inference.',
        text: 'The language model runs on vLLM, containerized in Docker, so documents and questions never leave the company’s own infrastructure.',
      },
      {
        lead: 'Natural-language search with access control.',
        text: 'Inspectors ask questions in plain language and get answers grounded in the manuals, with individual access controls on who can query what.',
      },
    ],
    why: [
      'It turns a shelf of manuals into something an inspector can ask in the field, and it is the template for putting other internal documents behind the same retrieval layer.',
    ],
  },
  'multimodal-data': {
    when: '2024 – now',
    role: 'Leads data acquisition and schema design',
    stack: ['Drone footage', 'LiDAR scans', 'Job-site video', 'Permit documents', 'MySQL', 'Annotation'],
    flowTitle: 'From the job site to model-ready data',
    flow: [
      {name: 'Collect', text: 'Drone, LiDAR and inspector/contractor video'},
      {name: 'Structure', text: 'A schema that ties every capture to its job'},
      {name: 'Ground truth', text: 'Permit documents turned into labelled examples'},
      {name: 'Annotate', text: 'Ready for labelling and model training'},
    ],
    problem: [
      'AI remote inspection and AI plan review both need training data that does not exist off the shelf: real job sites, real permits, captured in many formats by many people.',
    ],
    built: [
      {
        lead: 'A multi-modal robotics dataset.',
        text: 'Acquisition and structuring of drone footage, LiDAR 3D scans and contractor and inspector video across active job sites, organized for annotation and computer-vision training.',
      },
      {
        lead: 'Ground truth for AI plan review.',
        text: 'Permit documents submitted by contractors sourced and structured into a domain-specific dataset, establishing ground-truth examples from raw documentation.',
      },
      {
        lead: 'Data plumbing behind the platform.',
        text: 'Integrated county government APIs for permit, contractor and jurisdiction data, and designed the MySQL schema and queries that power the inspector dashboard and mobile app.',
      },
    ],
    why: [
      'Models are only as good as their data. This work is what makes the AI inspection features trainable, and keeps every capture traceable to the job it came from.',
    ],
  },
  'redundancy-resolution': {
    when: '2016 – 2024 (published 2026)',
    role: 'PhD research: algorithm design, modelling, data collection and evaluation',
    stack: ['Motion planning', 'Weighted Least Norm', 'Gradient projection', 'OpenSim 4.1', 'C++', 'MATLAB', 'Vicon'],
    flowTitle: 'From human motion to robot motion',
    flow: [
      {name: 'Capture', text: 'People performing daily tasks, recorded on Vicon'},
      {name: 'Model', text: 'A 10-DOF human upper-body model in OpenSim'},
      {name: 'Learn the style', text: 'Phase-dominant criteria from human joint data'},
      {name: 'Resolve', text: 'WLN + gradient projection picks joint angles'},
      {name: 'Robot', text: '10–13 DOF arms that move like a person'},
    ],
    problem: [
      'A humanlike arm has more joints than a task strictly needs, so there are infinitely many ways to reach the same point. Standard solvers pick one that works mathematically but looks and feels unnatural, which matters for robots that work next to people and for assistive devices.',
    ],
    built: [
      {
        lead: 'A biomechanical model.',
        text: 'Built a 10-DOF human upper-body model with C++, OpenSim 4.1 and MATLAB to turn motion-capture data into precise joint trajectories.',
      },
      {
        lead: 'A human-inspired redundancy resolution.',
        text: 'Developed a motion planner using Weighted Least Norm with gradient projection, with phase-dominant performance criteria, that generates joint-angle trajectories closely matching human physiological ones.',
      },
      {
        lead: 'Behaviours on top of it.',
        text: 'Grasping, pick and place, object reorientation, door opening, bimanual manipulation, and visual and tactile servoing for 10 to 13 DOF humanoid arms.',
      },
    ],
    why: [
      'Robots that move the way people expect are easier to work beside and to trust. The work was accepted at IEEE/ASME AIM 2026 in Genova, Italy, and builds on a review of biomimetic arm-motion generation in MDPI Sensors (Editor’s Choice 2024).',
    ],
  },
  'mocap-dataset': {
    when: '2023',
    role: 'Designed the capture protocol, collected and published the data',
    stack: ['Vicon motion capture', 'IMU prototyping', 'Biomechanics', 'Open data', 'Zenodo'],
    flowTitle: 'How the dataset was made',
    flow: [
      {name: 'Prototype', text: 'IMU-based body tracking, sensor placement and calibration'},
      {name: 'Protocol', text: 'Capture sessions designed around daily activities'},
      {name: 'Record', text: 'Whole-body kinematics on a Vicon system'},
      {name: 'Publish', text: 'Open on Zenodo, described in MDPI Sensors'},
    ],
    problem: [
      'Research on humanlike robot motion needs good recordings of how people actually move during everyday tasks, and few open datasets cover the whole upper body at that fidelity.',
    ],
    built: [
      {
        lead: 'A first pass with IMUs.',
        text: 'Prototyped whole-body proprioceptive tracking with accelerometers and gyroscopes, working out placement and calibration, before moving to optical capture for higher fidelity.',
      },
      {
        lead: 'End-to-end Vicon data acquisition.',
        text: 'Designed the capture protocols and collected a whole-body kinematic dataset of activities of daily living.',
      },
      {
        lead: 'Open publication.',
        text: 'Released the data on Zenodo and described it in MDPI Sensors (2023), so other labs can build on it.',
      },
    ],
    why: [
      'It is the data behind the 10-DOF human-inspired motion work, and it is free for the robotics community to reuse.',
    ],
  },
  'haptic-teleoperation': {
    when: 'PhD research, CARRT Lab',
    role: 'Built the teleoperation systems and force feedback',
    stack: ['Phantom Omni / Geomagic Touch', 'Haptics', 'Visual servoing (IBVS, SIFT)', 'Baxter', 'WMRA', 'ROS'],
    flowTitle: 'Teleoperation with a sense of touch',
    flow: [
      {name: 'Stylus', text: 'Operator moves the Phantom Omni'},
      {name: 'Map', text: 'Encoder pose mapped to end-effector motion'},
      {name: 'Robot', text: '9-DOF wheelchair arm or Baxter moves'},
      {name: 'Sense', text: 'Obstacles, contact and joint torques'},
      {name: 'Feel', text: 'Force rendered back through the stylus'},
    ],
    problem: [
      'People who use a wheelchair-mounted robotic arm need to control it precisely without seeing every obstacle, and a joystick gives no sense of what the arm is touching.',
    ],
    built: [
      {
        lead: 'Haptic teleoperation for two robots.',
        text: 'Integrated and calibrated a Phantom Omni force-feedback device as the master controller for a 9-DOF wheelchair-mounted robotic arm (WMRA) and for the Baxter robot, mapping stylus position and orientation to end-effector motion and joint-level commands.',
      },
      {
        lead: 'Collision-aware force feedback.',
        text: 'Rendered resistance through the stylus as the remote arm approached obstacles, combined with image-based visual servoing (IBVS with SIFT) for joint mobility-and-manipulation control.',
      },
      {
        lead: 'Human-inspired grasp forces.',
        text: 'Used Baxter’s joint torque and force sensing to model grasp-force profiles from human demonstrations of daily-living tasks.',
      },
    ],
    why: [
      'Feeling the arm’s surroundings makes assistive teleoperation safer and more intuitive, especially for users with limited mobility.',
    ],
  },
  'learning-from-demonstration': {
    when: 'PhD research, published 2021',
    role: 'Designed and implemented perception and learning',
    stack: ['ROS', 'Mask R-CNN', 'Pose estimation', 'Reinforcement learning', 'Baxter', 'Kinova (7 DOF)', 'PyTorch', 'TensorFlow'],
    flowTitle: 'Teaching a robot by showing it',
    flow: [
      {name: 'Demonstrate', text: 'A person performs a daily-living task'},
      {name: 'Perceive', text: 'Mask R-CNN finds objects; pose estimation tracks the person'},
      {name: 'Learn', text: 'Imitation and reinforcement learning'},
      {name: 'Execute', text: 'Baxter or a Kinova arm repeats the task'},
    ],
    problem: [
      'Programming every assistive task by hand does not scale. A robot that can learn from watching a person do a task can be taught new ones by the people who need them.',
    ],
    built: [
      {
        lead: 'Perception.',
        text: 'Human pose estimation and object recognition with Mask R-CNN, integrated in ROS.',
      },
      {
        lead: 'Learning and planning.',
        text: 'Imitation learning from human demonstrations of activities of daily living, with reinforcement-learning planners on the Baxter robot and a 7-DOF Kinova arm.',
      },
      {
        lead: 'End to end.',
        text: 'Led the projects from concept to deployment on real robots, with tested C++ and Python software.',
      },
    ],
    why: [
      'Published at ASME IMECE 2021, this work connects the lab’s human-motion research to robots that can actually carry out daily-living tasks.',
    ],
  },
  'haptic-sleeves': {
    when: '2019',
    role: 'Designed and built the device; first author',
    stack: ['Wearables', 'Vibrotactile actuators', 'Bone-conduction speakers', 'Haptics', 'Accessibility'],
    flowTitle: 'Music you can feel',
    flow: [
      {name: 'Audio', text: 'Musical audio goes in'},
      {name: 'Translate', text: 'Sound is turned into tactile signals'},
      {name: 'Sleeves', text: 'Vibrotactile and bone-conduction actuators on the arms'},
      {name: 'Feel', text: 'The music arrives as touch'},
    ],
    problem: [
      'People with hearing impairment miss much of what music carries. The question was whether touch could carry some of it instead.',
    ],
    built: [
      {
        lead: 'A wearable haptic output device.',
        text: 'Sleeves with vibrotactile and bone-conduction speaker actuators that translate musical audio into tactile sensation along the arms.',
      },
    ],
    why: [
      'It explores touch as a second channel for music for people with hearing impairment. Published at ACM PETRA 2019 in Rhodes, Greece.',
    ],
  },
};
