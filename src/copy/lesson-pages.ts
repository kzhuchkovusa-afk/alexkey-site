/**
 * /trial-lessons/<id> — one open page per trial lesson, so an owner can find it in search. The page tells what happens in
 * class; the files still open only after the form on /trial-lessons.
 * Every line is taken from the teacher script of that lesson (checked 26.12.2026). Times are the ones in the script:
 * where the script gives none, the plan has no time and no total.
 */
export interface LessonPage {
  id: 'minecraft' | 'python' | 'roblox' | 'delightex' | 'robotics';
  seo: { title: string; description: string };
  h1: string;
  lead: string;
  /** Total from the script, as text and as ISO 8601 for schema.org. */
  length?: { label: string; iso: string };
  plan: { title: string; text: string; time?: string }[];
  learns: string[];
}

export const lessonPagesCopy = {
  crumb: 'Free trial lessons',
  planTitle: 'What happens in class',
  learnsTitle: 'What students do',
  filesTitle: 'What you get',
  needsTitle: 'What you need',
  lengthLabel: 'Length',
  agesLabel: 'Ages',
  button: 'Get this lesson free',
  buttonNote: 'Leave your name, email and phone. All five lessons open right away.',
  otherTitle: 'Other free trial lessons',
  otherLink: 'See the lesson',
  end: 'Teach it in your center this week.',
};

export const lessonPages: LessonPage[] = [
  {
    id: 'minecraft',
    seo: {
      title: 'Free Minecraft Education lesson plan for ages 7–8',
      description:
        'A 90-minute first coding class in Minecraft Education: chicken rain, a name in blocks and a skyscraper. Slides, teacher script, homework and parent note.',
    },
    h1: 'Free Minecraft Education lesson plan for ages 7–8',
    lead: 'A first coding class for kids’ centers. Students write three short programs with code blocks and see each one happen in their own world.',
    length: { label: '90 minutes', iso: 'PT90M' },
    plan: [
      { title: 'Introduction and class rules', text: 'How Minecraft Education differs from the game kids play at home, and what can be built with code.', time: '10 min' },
      { title: 'Create a world', text: 'Everyone sets up a new world, slide by slide.', time: '10 min' },
      { title: 'First code: chicken rain', text: 'Students join a repeat block and a command and make it rain chickens.', time: '25 min' },
      { title: 'Second code: a name in the sky', text: 'The print block writes each student’s name with blocks.', time: '20 min' },
      { title: 'Third code: a skyscraper', text: 'The fill command puts up a whole building at once.', time: '15 min' },
      { title: 'Show it to parents', text: 'Parents come in, see the results and hear how their child did.', time: '10 min' },
    ],
    learns: ['Snap code blocks together in the right order', 'Repeat a command with a loop', 'Use coordinates to choose where to build'],
  },
  {
    id: 'python',
    seo: {
      title: 'Free Python lesson plan for beginners, ages 12+',
      description:
        'A first Python class for kids 12+: print, input, variables and a survey each student writes. 95 minutes, with slides, a teacher script and a crossword.',
    },
    h1: 'Free Python lesson plan for beginners, ages 12+',
    lead: 'A first class in real text code. By the end every student has a working survey that asks questions and prints the answers.',
    length: { label: '95 minutes with a break', iso: 'PT95M' },
    plan: [
      { title: 'Introduction', text: 'What Python is and what people make with it.', time: '10 min' },
      { title: 'Preparation and variables', text: 'Open the editor and store a first value.', time: '10 min' },
      { title: 'First code: input, output and data types', text: 'Students print text, ask a question and use the answer.', time: '25 min' },
      { title: 'Break', text: 'Five minutes away from the screen.', time: '5 min' },
      { title: 'Create a survey', text: 'At least five questions. Students come up with some of their own.', time: '25 min' },
      { title: 'Recap', text: 'What we learned and what each command does.', time: '5 min' },
      { title: 'Show it to parents', text: 'Students run the survey for their parents. The teacher gives feedback.', time: '15 min' },
    ],
    learns: ['Print text and ask for input', 'Keep answers in variables', 'Tell text from numbers', 'Save, run and test a program'],
  },
  {
    id: 'roblox',
    seo: {
      title: 'Free Roblox Studio lesson plan for kids 11+',
      description:
        'A first game development class: students repair a broken Roblox Studio level. Slides, a teacher script, the ready level file, tasks and a parent note.',
    },
    h1: 'Free Roblox Studio lesson plan for kids 11+',
    lead: 'A first class in game development. Students get a broken game level from a “junior programmer” and have to fix it to reach the end. The level file is included.',
    plan: [
      { title: 'How games are made', text: 'What a game engine does, and the path from an idea to a release.' },
      { title: 'Fix the steps', text: 'The platforms are scattered. Students line them up with the Move tool.' },
      { title: 'Finish the road', text: 'One platform is too short. Students resize it with the Scale tool.' },
      { title: 'Unfreeze the ring', text: 'One ring does not move. Students find its script and fix the variable.' },
      { title: 'Repair the raft', text: 'Students move the raft’s end point and see how objects are nested.' },
      { title: 'Reach the finish', text: 'Drive the car, talk to the wizard and get through the teleport.' },
    ],
    learns: ['Move and resize objects in a 3D space', 'Read a short script and fix a variable', 'Test a level, find a mistake and correct it'],
  },
  {
    id: 'delightex',
    seo: {
      title: 'Free 3D coding lesson plan in Delightex, ages 9–10',
      description:
        'A 90-minute class in 3D design and block coding: students build a virtual room and make a character talk. Slides, teacher script, tasks and parent note.',
    },
    h1: 'Free 3D coding lesson plan in Delightex, ages 9–10',
    lead: 'Students build a room in 3D, furnish it their own way and write a first program that makes a character talk. Delightex used to be called CoSpaces Edu.',
    length: { label: '90 minutes', iso: 'PT90M' },
    plan: [
      { title: 'Introduction', text: 'What Delightex is and what can be made in it.', time: '10 min' },
      { title: 'First steps', text: 'Look at the finished room and start a new project.', time: '15 min' },
      { title: 'Size and movement', text: 'Change a wall block along the X, Y and Z axes.', time: '20 min' },
      { title: 'Rotate and finish the room', text: 'Turn the walls and close the room.', time: '20 min' },
      { title: 'Furnish it and add code', text: 'Group objects, change them, then make a character speak with CoBlocks.', time: '20 min' },
      { title: 'Closing', text: 'Save the work, play a short quiz and talk to parents.', time: '5 min' },
    ],
    learns: ['Work with width, height and length in 3D', 'Rotate and group objects', 'Write a first program with CoBlocks'],
  },
  {
    id: 'robotics',
    seo: {
      title: 'Free LEGO SPIKE Essential lesson plan: Ferris wheel',
      description:
        'A first robotics class for ages 9–10: build a Ferris wheel with SPIKE Essential, add a motor and program it. Slides, teacher script and worksheet.',
    },
    h1: 'Free robotics lesson plan: a Ferris wheel, ages 9–10',
    lead: 'A first robotics class with LEGO Education SPIKE Essential. Students build a Ferris wheel, add a motor and write the program that spins it.',
    plan: [
      { title: 'Welcome', text: 'Meet the class and talk about the course.', time: '10 min' },
      { title: 'What makes a robot', text: 'A hub, a motor, a sensor and a program. Students learn why all four matter.' },
      { title: 'Build the Ferris wheel', text: 'Step-by-step building, with a pause to see why a triangle is the most stable shape.', time: '30–40 min' },
      { title: 'Program it', text: 'Connect the hub to the tablet, then use motor blocks and the color light matrix.' },
      { title: 'Engineering challenge', text: 'Rebuild a different version of the wheel from one picture, without instructions.', time: '10 min' },
      { title: 'Show it to parents', text: 'Students explain what they built and how the program works.' },
    ],
    learns: ['Build a stable model from instructions', 'Name the parts of a robot', 'Control a motor with a program', 'Rebuild a model from a picture'],
  },
];
