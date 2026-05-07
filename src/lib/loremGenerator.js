const CLASSIC_WORDS = ["lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit", "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore", "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud", "exercitation", "ullamco", "laboris", "nisi", "ut", "aliquip", "ex", "ea", "commodo", "consequat", "duis", "aute", "irure", "dolor", "in", "reprehenderit", "in", "voluptate", "velit", "esse", "cillum", "dolore", "eu", "fugiat", "nulla", "pariatur", "excepteur", "sint", "occaecat", "cupidatat", "non", "proident", "sunt", "in", "culpa", "qui", "officia", "deserunt", "mollit", "anim", "id", "est", "laborum"];

const HACKER_WORDS = ["cloud", "server", "matrix", "database", "encryption", "mainframe", "firewall", "protocol", "circuit", "neural", "interface", "bandwidth", "virtual", "terminal", "algorithm", "nanotechnology", "quantum", "cyber", "hacker", "system", "kernel", "binary", "proxy", "firewall", "script", "backdoor", "exploit", "zero-day"];

const HIPSTER_WORDS = ["aesthetic", "artisan", "beard", "bespoke", "brunch", "chillwave", "coffee", "craft", "distillery", "ethical", "fixie", "gastropub", "heirloom", "hummus", "indigo", "kale", "letterpress", "microdosing", "normcore", "organic", "pickled", "quinoa", "retro", "sriracha", "truffle", "vinyl", "yolo"];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const generateLorem = (type, count, variant) => {
  const source = variant === 'hacker' ? HACKER_WORDS : variant === 'hipster' ? HIPSTER_WORDS : CLASSIC_WORDS;
  
  if (type === 'words') {
    return Array.from({ length: count }, () => getRandom(source)).join(' ');
  }
  
  if (type === 'sentences') {
    return Array.from({ length: count }, () => {
      const len = Math.floor(Math.random() * 8) + 5;
      const sentence = Array.from({ length: len }, () => getRandom(source)).join(' ');
      return sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.';
    }).join(' ');
  }
  
  // paragraphs
  return Array.from({ length: count }, () => {
    const sCount = Math.floor(Math.random() * 3) + 3;
    return Array.from({ length: sCount }, () => {
      const len = Math.floor(Math.random() * 8) + 5;
      const sentence = Array.from({ length: len }, () => getRandom(source)).join(' ');
      return sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.';
    }).join(' ');
  }).join('\n\n');
};
