import { BlogPost, LessonModule, StudentNote, TravelDestination } from '../types';
import heroWorkspaceImg from '../assets/images/hero_bonnhi_workspace_1795234725603.jpg';
import kyotoMorningImg from '../assets/images/travel_kyoto_morning_1795234726629.jpg';
import lisbonTramImg from '../assets/images/travel_lisbon_tram_1795234727701.jpg';
import ellaTrainImg from '../assets/images/travel_ella_train_1795234726881.jpg';
import codingDeskImg from '../assets/images/coding_notebook_desk_1795234727230.jpg';

export const HERO_WORKSPACE_IMAGE = heroWorkspaceImg;

export const COVER_PRESETS = [
  {
    label: 'Coastal Cafe Workspace',
    url: heroWorkspaceImg,
    alt: 'Bonnhi coding by a sunlit coastal window',
  },
  {
    label: 'Kyoto Dawn Alley',
    url: kyotoMorningImg,
    alt: 'Quiet timber townhouses and coffee lantern in Kyoto at dawn',
  },
  {
    label: 'Lisbon Hillside Tram',
    url: lisbonTramImg,
    alt: 'Yellow tram descending a cobblestone street toward the Tagus river in Lisbon',
  },
  {
    label: 'Sri Lanka Highland Train',
    url: ellaTrainImg,
    alt: 'Blue highland train curving through misty green tea estates in Ella',
  },
  {
    label: 'Algorithm Study Desk',
    url: codingDeskImg,
    alt: 'Laptop and dot-grid notebook with hand-drawn binary tree diagrams',
  },
];

export const INITIAL_POSTS: BlogPost[] = [
  {
    id: 'kyoto-dawn-recursion',
    title: 'Explaining Recursion Over Pour-Over Coffee in Kyoto',
    subtitle:
      'Why tracing nested temple courtyards helped my Tuesday evening cohort finally stop fearing base cases.',
    category: 'Coding & Pedagogy',
    date: 'October 14, 2026',
    readTime: '6 min read',
    location: 'Kyoto, Japan',
    coordinates: '35.0116° N, 135.7681° E',
    coverImage: kyotoMorningImg,
    coverAlt: 'Quiet Kyoto wooden street at dawn with a glowing coffee shop lantern',
    featured: true,
    cameraNote: '35mm · f/2.8 · 1/125s · ISO 400',
    paragraphs: [
      'Most students hit a wall with recursion not because the syntax is hard, but because we teach the call stack as an abstract elevator before showing them what a self-similar space feels like.',
      'Before my 7:00 PM live workshop from a quiet machiya guesthouse in Higashiyama, I walked down a narrow stone lane where three nested wooden gates opened into progressively smaller moss gardens. Each gate asked the exact same question: is there another courtyard behind this door, or have I reached the garden wall?',
      'That evening, instead of starting with factorials, we modeled nested folders and city transit connections as plain objects. Every student wrote the base case first—the garden wall—before writing a single recursive call. Within twenty minutes, twelve beginners who had struggled for weeks were writing clean tree traversals without memorizing templates.',
    ],
    codeSnippet: {
      title: 'courtyardDepth.js — Base Case First',
      language: 'javascript',
      code: `function countCourtyards(gate) {
  // Base case: the stone garden wall
  if (!gate || !gate.innerGate) {
    return 1;
  }
  // Trust the smaller subproblem
  return 1 + countCourtyards(gate.innerGate);
}

const higashiyama = {
  name: 'Outer Timber Gate',
  innerGate: {
    name: 'Cedar Arch',
    innerGate: { name: 'Moss Sanctuary', innerGate: null },
  },
};

console.log('Total spaces:', countCourtyards(higashiyama));`,
    },
  },
  {
    id: 'ella-train-offline-first',
    title: 'Six Hours on the Kandy-to-Ella Train Without Wi-Fi',
    subtitle:
      'What grading forty React pull requests inside a rattling blue carriage taught me about offline-first resilience.',
    category: 'Travel Dispatches',
    date: 'September 28, 2026',
    readTime: '5 min read',
    location: 'Ella, Sri Lanka',
    coordinates: '6.8667° N, 81.0466° E',
    coverImage: ellaTrainImg,
    coverAlt: 'Blue train winding through misty emerald tea plantations in highland Sri Lanka',
    cameraNote: '28mm · f/4.0 · 1/500s · ISO 200',
    paragraphs: [
      'Somewhere past Hatton, cellular bars disappear completely behind cloud forest and terraced tea slopes. Normally that spells panic for an online coding instructor with a cohort deadline—unless your entire review workflow runs locally.',
      'Before boarding in Kandy, I cloned every student repository, cached documentation bundles, and queued up local test suites. For six slow, breezy hours, with cardamom tea steaming beside my trackpad, I wrote the sharpest code feedback of the semester.',
      'Zero Slack pings. Zero browser tabs. Just tests, diffs, and mountain air. When our software assumes reliable fiber everywhere, we forget how calm and deliberate local-first tools feel.',
    ],
  },
  {
    id: 'lisbon-state-machines',
    title: 'Tram 28 and Finite State Machines on Steep Hills',
    subtitle:
      'A single-track tram line in Alfama is the clearest real-world metaphor for eliminating impossible UI states.',
    category: 'Coding & Pedagogy',
    date: 'August 19, 2026',
    readTime: '7 min read',
    location: 'Lisbon, Portugal',
    coordinates: '38.7223° N, 9.1393° W',
    coverImage: lisbonTramImg,
    coverAlt: 'Classic yellow Lisbon tram ascending cobblestone hill overlooking the Tagus river',
    cameraNote: '50mm · f/5.6 · 1/320s · ISO 160',
    paragraphs: [
      'Watch a yellow tram navigate Rua da Bica at dusk and you notice something crucial: the tracks only allow one car through the narrowest pinch at a time. Two boolean flags—isMovingNorth and isMovingSouth—would cause a head-on collision in software just as quickly as on cobblestones.',
      'In class, junior engineers often model async form flows with four independent booleans: isLoading, isSuccess, isError, and isRetrying. Inevitably, a fast double-click leaves both isLoading and isError true at the same moment.',
      'By replacing scattered booleans with one explicit status union—idle, loading, success, or error—impossible UI states vanish by construction.',
    ],
    codeSnippet: {
      title: 'tramSignal.ts — Explicit State Over Booleans',
      language: 'typescript',
      code: `type RequestState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; payload: string[] }
  | { status: 'error'; message: string };

function nextTramAction(state: RequestState): string {
  switch (state.status) {
    case 'idle':
      return 'Ready to depart';
    case 'loading':
      return 'Climbing hill — controls locked';
    case 'success':
      return \`Arrived with \${state.payload.length} stops\`;
    case 'error':
      return \`Track blocked: \${state.message}\`;
  }
}`,
    },
  },
  {
    id: 'dot-grid-notebooks',
    title: 'Why I Still Sketch Binary Trees on Paper Before Opening VS Code',
    subtitle:
      'My five-minute notebook ritual that helps bootcamp students cut debugging time in half.',
    category: 'Coding & Pedagogy',
    date: 'July 04, 2026',
    readTime: '4 min read',
    location: 'Chiang Mai, Thailand',
    coordinates: '18.7883° N, 98.9853° E',
    coverImage: codingDeskImg,
    coverAlt: 'Silver laptop beside an open dot-grid notebook with sketched binary trees',
    cameraNote: '35mm · f/2.0 · 1/160s · ISO 250',
    paragraphs: [
      'Every time a student tells me they feel stuck on an algorithm problem, I ask them to close their laptop lid for four minutes and draw the shape of the data with a pen.',
      'When your eyes are locked on syntax highlighting, every bug looks like a missing bracket. On unruled or dot-grid paper, pointer swaps and off-by-one boundaries jump off the page immediately.',
      'My travel backpack always carries one A5 dot-grid notebook and a fountain pen. Half the pages hold flight timings and train seat numbers; the other half hold tree rotations and API diagrams.',
    ],
  },
  {
    id: 'coastal-desk-rhythm',
    title: 'Designing a Teaching Schedule That Survives Eight Time Zones',
    subtitle:
      'Asynchronous video walkthroughs, crisp office hours, and protecting slow mornings on the road.',
    category: 'Travel Dispatches',
    date: 'May 22, 2026',
    readTime: '5 min read',
    location: 'Weligama, Sri Lanka',
    coordinates: '5.9750° N, 80.4297° E',
    coverImage: heroWorkspaceImg,
    coverAlt: 'Bonnhi writing code beside an open coastal cafe window with coffee and notebook',
    cameraNote: '35mm · f/2.2 · 1/250s · ISO 100',
    paragraphs: [
      'People imagine teaching remotely from coastal towns means endlessly chasing cafes at midnight. It did for my first six months—until I learned to separate live energy from deep review.',
      'Now I anchor just two live 90-minute studio sessions per week timed to overlap Europe and Asia afternoons, while recording personalized 4-minute Loom code teardowns every morning before the sea breeze picks up.',
      'Students get calmer, higher-signal explanations they can pause and replay, and I get to step outside before noon to explore wherever the week has landed me.',
    ],
  },
];

export const LESSON_MODULES: LessonModule[] = [
  {
    id: 'lesson-recursion',
    number: '01',
    title: 'In-Order Tree Traversal',
    locationContext: 'Sketched in Kyoto · Data Structures',
    summary:
      'Traverse a binary search tree in ascending order using a clean 5-line recursive walk.',
    prompt:
      'Edit the values in the tree or modify inOrder() to collect nodes in reverse (descending) order, then press Run Code.',
    starterCode: `const tree = {
  val: 15,
  left: { val: 10, left: { val: 8, left: null, right: null }, right: { val: 12, left: null, right: null } },
  right: { val: 20, left: { val: 17, left: null, right: null }, right: { val: 25, left: null, right: null } }
};

function inOrder(node, result = []) {
  if (!node) return result;
  inOrder(node.left, result);
  result.push(node.val);
  inOrder(node.right, result);
  return result;
}

const sorted = inOrder(tree);
console.log('In-order sequence:', sorted.join(' -> '));
console.log('Total nodes visited:', sorted.length);`,
    solutionCode: `const tree = {
  val: 15,
  left: { val: 10, left: { val: 8, left: null, right: null }, right: { val: 12, left: null, right: null } },
  right: { val: 20, left: { val: 17, left: null, right: null }, right: { val: 25, left: null, right: null } }
};

function reverseOrder(node, result = []) {
  if (!node) return result;
  reverseOrder(node.right, result);
  result.push(node.val);
  reverseOrder(node.left, result);
  return result;
}

const descending = reverseOrder(tree);
console.log('Reverse sequence:', descending.join(' -> '));
console.log('Root value:', tree.val);`,
  },
  {
    id: 'lesson-bfs',
    number: '02',
    title: 'Shortest Train Route (BFS)',
    locationContext: 'Written on the Ella Line · Graph Algorithms',
    summary:
      'Use Breadth-First Search to find the fewest stops between two mountain railway stations.',
    prompt:
      'Try changing the destination from "Ella" to "Badulla" or adding a new track edge to see how BFS discovers the shortest path.',
    starterCode: `const railwayMap = {
  Kandy: ['Peradeniya', 'Matale'],
  Peradeniya: ['Kandy', 'NanuOya'],
  Matale: ['Kandy'],
  NanuOya: ['Peradeniya', 'Haputale'],
  Haputale: ['NanuOya', 'Ella'],
  Ella: ['Haputale', 'Badulla'],
  Badulla: ['Ella']
};

function shortestRoute(graph, start, target) {
  const queue = [[start]];
  const visited = new Set([start]);

  while (queue.length > 0) {
    const path = queue.shift();
    const station = path[path.length - 1];
    if (station === target) return path;

    for (const next of graph[station] || []) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([...path, next]);
      }
    }
  }
  return [];
}

const route = shortestRoute(railwayMap, 'Kandy', 'Ella');
console.log('Optimal route:', route.join(' -> '));
console.log('Stops required:', route.length - 1);`,
    solutionCode: `const railwayMap = {
  Kandy: ['Peradeniya', 'Matale'],
  Peradeniya: ['Kandy', 'NanuOya'],
  Matale: ['Kandy'],
  NanuOya: ['Peradeniya', 'Haputale'],
  Haputale: ['NanuOya', 'Ella'],
  Ella: ['Haputale', 'Badulla'],
  Badulla: ['Ella']
};

function shortestRoute(graph, start, target) {
  const queue = [[start]];
  const visited = new Set([start]);

  while (queue.length > 0) {
    const path = queue.shift();
    const station = path[path.length - 1];
    if (station === target) return path;

    for (const next of graph[station] || []) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([...path, next]);
      }
    }
  }
  return [];
}

const route = shortestRoute(railwayMap, 'Kandy', 'Badulla');
console.log('Full highland route:', route.join(' -> '));
console.log('Total segments:', route.length - 1);`,
  },
  {
    id: 'lesson-closure',
    number: '03',
    title: 'Packing List Memoizer (Closures)',
    locationContext: 'Taught in Lisbon · JavaScript Fundamentals',
    summary:
      'See how lexical closures remember previous calculations so repeated lookups cost almost nothing.',
    prompt:
      'Run the snippet to inspect cache hits vs. fresh computations, then add a fourth destination call.',
    starterCode: `function createPackEstimator() {
  const cache = {};
  return function estimateKg(days) {
    if (cache[days] !== undefined) {
      console.log(\`[Cache Hit] \${days} days -> \${cache[days]} kg\`);
      return cache[days];
    }
    const weight = Number((4.5 + days * 0.35).toFixed(1));
    cache[days] = weight;
    console.log(\`[Computed] \${days} days -> \${weight} kg\`);
    return weight;
  };
}

const estimator = createPackEstimator();
estimator(7);
estimator(14);
estimator(7);`,
    solutionCode: `function createPackEstimator() {
  const cache = {};
  return function estimateKg(days) {
    if (cache[days] !== undefined) {
      console.log(\`[Cache Hit] \${days} days -> \${cache[days]} kg\`);
      return cache[days];
    }
    const weight = Number((4.5 + days * 0.35).toFixed(1));
    cache[days] = weight;
    console.log(\`[Computed] \${days} days -> \${weight} kg\`);
    return weight;
  };
}

const estimator = createPackEstimator();
estimator(7);
estimator(14);
estimator(7);
estimator(21);
estimator(21);`,
  },
];

export const TRAVEL_DESTINATIONS: TravelDestination[] = [
  {
    id: 'kyoto',
    city: 'Kyoto',
    country: 'Japan',
    region: 'East Asia',
    coordinates: '35.0116° N, 135.7681° E',
    mapX: 84,
    mapY: 36,
    stayDuration: '6 weeks',
    cohortTaught: 'Algorithms & Trees Cohort',
    favoriteCafe: 'Weekenders Coffee Tominokoji',
    wifiNote: '180 Mbps fiber in Higashiyama guesthouse',
    story:
      'Mornings started with quiet walks past cedar machiya alleys before Japan woke up. Taught three evening JavaScript workshops a week and sketched graph problems beside the Kamo River.',
    photo: kyotoMorningImg,
    photoAlt: 'Misty dawn street in Kyoto outside a warm-lit wooden coffee bar',
    exif: '35mm · f/2.8 · 1/125s · ISO 400',
  },
  {
    id: 'lisbon',
    city: 'Lisbon',
    country: 'Portugal',
    region: 'Southern Europe',
    coordinates: '38.7223° N, 9.1393° W',
    mapX: 46,
    mapY: 34,
    stayDuration: '8 weeks',
    cohortTaught: 'TypeScript & UI Architecture',
    favoriteCafe: 'Fabrica Coffee Roasters, Principe Real',
    wifiNote: '95 Mbps co-working studio near Bairro Alto',
    story:
      'Steep cobblestone hills, Atlantic light bouncing off azulejo tiles, and long afternoon office hours overlooking the Tagus river. Built our entire state-machine curriculum here.',
    photo: lisbonTramImg,
    photoAlt: 'Sunlit Lisbon hillside street with yellow tram tracks descending toward the river',
    exif: '50mm · f/5.6 · 1/320s · ISO 160',
  },
  {
    id: 'ella',
    city: 'Ella',
    country: 'Sri Lanka',
    region: 'South Asia',
    coordinates: '6.8667° N, 81.0466° E',
    mapX: 70,
    mapY: 54,
    stayDuration: '4 weeks',
    cohortTaught: 'React & Offline-First Systems',
    favoriteCafe: 'Hillside Porch overlooking Ella Gap',
    wifiNote: '35 Mbps LTE hotspot + offline Git reviews',
    story:
      'Rode the blue highland train through mist-covered tea terraces with a backpack full of student pull requests cached locally. Unmatched clarity when signal drops to zero.',
    photo: ellaTrainImg,
    photoAlt: 'Scenic highland blue train curving along green Sri Lankan tea estates',
    exif: '28mm · f/4.0 · 1/500s · ISO 200',
  },
  {
    id: 'weligama',
    city: 'Weligama',
    country: 'Sri Lanka',
    region: 'Indian Ocean Coast',
    coordinates: '5.9750° N, 80.4297° E',
    mapX: 69,
    mapY: 57,
    stayDuration: '5 weeks',
    cohortTaught: 'Full-Stack Web Studio',
    favoriteCafe: 'Salt & Sea Window Counter',
    wifiNote: '60 Mbps coastal fiber with backup 4G router',
    story:
      'Recorded 40+ personalized student code reviews every morning before noon with ocean swells outside the wooden shutters, leaving afternoons free for long walks along the bay.',
    photo: heroWorkspaceImg,
    photoAlt: 'Bonnhi smiling at a coastal window cafe desk with laptop and coffee',
    exif: '35mm · f/2.2 · 1/250s · ISO 100',
  },
];

export const STUDENT_NOTES: StudentNote[] = [
  {
    id: 'note-1',
    name: 'Arjun Menon',
    role: 'Frontend Engineer at ClearRoute',
    cohort: 'Spring 2026 Cohort · Remote from Bengaluru',
    quote:
      'Before Bonnhi’s tree-sketching workshop, I memorized LeetCode patterns and forgot them a week later. Tracing problems on paper first helped me pass three technical interviews and land my first frontend role.',
  },
  {
    id: 'note-2',
    name: 'Clara Lindqvist',
    role: 'Product Developer at Nordisk Tools',
    cohort: 'Lisbon Summer Intensive',
    quote:
      'Bonnhi never rushes past the "why." Her 4-minute morning code walkthroughs turned my tangled React booleans into clean state machines I still reference at work.',
  },
  {
    id: 'note-3',
    name: 'Mateo Rivera',
    role: 'Junior Full-Stack Engineer',
    cohort: 'Autumn 2025 Mentorship',
    quote:
      'What makes her teaching stick is how grounded it is. Comparing breadth-first search to mountain train transfers made graph traversal click in ten minutes flat.',
  },
];
