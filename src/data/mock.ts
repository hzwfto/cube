export type SentenceData = {
  id: string;
  english: string;
  chinese: string;
  explanation?: {
    translation: string;
    structure: string[];
    grammar: string[];
  };
};

export type ParagraphData = {
  id: string;
  sentences: SentenceData[];
};

export type Article = {
  id: string;
  title: string;
  desc: string;
  views: string;
  tag: string;
  image: string;
  content: ParagraphData[];
};

export const articles: Article[] = [
  {
    id: '1',
    title: 'My Friend Jack',
    desc: '文章介绍了我的朋友Jack一家，他们都喜欢中国。',
    views: '9999',
    tag: '人际交往',
    image: 'https://api.dicebear.com/7.x/bottts/svg?seed=Jack&backgroundColor=FF8B66',
    content: [
      {
        id: 'p1',
        sentences: [
          { id: 's1', english: 'Can plants talk?', chinese: '植物会说话吗？' },
          { id: 's2', english: 'The answer is yes---but the pitch (音调) of their voices is too high for people to hear.', chinese: '答案是肯定的——但它们声音的音调太高，人类听不到。' },
          { id: 's3', english: 'A new study has found that plants "shout" when they are not getting enough water.', chinese: '一项新研究发现，当植物得不到足够的水时，它们会“大喊大叫”。' }
        ]
      },
      {
        id: 'p2',
        sentences: [
          { id: 's4', english: 'In this study, some scientists grew three groups of tomato plants.', chinese: '在这项研究中，一些科学家种植了三组番茄植株。' },
          { id: 's5', english: 'The first group was watered.', chinese: '第一组被浇水了。' },
          { id: 's6', english: 'The second group was not watered.', chinese: '第二组没有浇水。' },
          { 
            id: 's7', 
            english: 'The third group was watered, but their stems (茎) were cut off.', 
            chinese: '第三组被浇了水，但它们的茎被剪掉了。',
            explanation: {
              translation: '第三组（植物）被浇了水，但它们的茎被剪掉了。',
              structure: [
                '由 **but** 连接的并列句，前后均为**被动语态**：',
                '前分句：The third group（主语）+ was watered（谓语）',
                '后分句：their stems（主语）+ were cut off（谓语）'
              ],
              grammar: [
                '一般过去时被动语态： was/were + 过去分词',
                '**cut** 不规则变化： cut → cut → cut',
                '**cut off**: 固定短语，意为“切断、剪掉”'
              ]
            }
          },
          { id: 's8', english: 'The scientists used microphones to record (记录) their sound.', chinese: '科学家们用麦克风记录了它们的声音。' }
        ]
      },
      {
        id: 'p3',
        sentences: [
          { id: 's9', english: 'The plants in the first group were quiet.', chinese: '第一组的植物很安静。' },
          { id: 's10', english: 'But the plants in the second and third groups made a lot of noise.', chinese: '但是第二组和第三组的植物发出很多噪音。' },
          { id: 's11', english: 'In fact, a single plant can make about 30 to 50 such sounds per hour.', chinese: '事实上，一株植物每小时大约能发出 30 到 50 次这样的声音。' }
        ]
      },
      {
        id: 'p4',
        sentences: [
          { id: 's12', english: 'The scientists found that many other plants also "shouted".', chinese: '科学家们发现许多其他植物也会“大喊”。' },
          { id: 's13', english: 'They included strawberry, grape and lemon.', chinese: '其中包括草莓、葡萄和柠檬。' }
        ]
      },
      {
        id: 'p5',
        sentences: [
          { id: 's14', english: 'How do plants make these sounds?', chinese: '植物是如何发出这些声音的？' },
          { id: 's15', english: '"It\'s not clear yet," said Linda, one of the scientists.', chinese: '“目前还不清楚，”其中一位科学家琳达说。' },
          { id: 's16', english: '"But we think that air bubbles (气泡) break in the plant\'s vascular system (维管系统).', chinese: '“但我们认为植物维管系统中气泡破裂。”' },
          { id: 's17', english: 'That may have caused the sounds."', chinese: '这可能引起了各种声音。' }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'Be Healthy!',
    desc: '多吃健康食物、常运动，就能健康快乐。',
    views: '3.18 w',
    tag: '身体与健康',
    image: 'https://api.dicebear.com/7.x/fun-emoji/svg?seed=apple&backgroundColor=67D5B5',
    content: [
      {
        id: 'p1',
        sentences: [
          { id: 's1', english: 'Eating healthy food and exercising regularly is the key to a happy and healthy life.', chinese: '多吃健康食物和多运动是健康快乐生活的关键' },
          { id: 's2', english: 'We should eat more vegetables and fruits.', chinese: '我们应该多吃蔬菜水果。' }
        ]
      },
      {
        id: 'p2',
        sentences: [
           { id: 's3', english: 'Do not eat too much fast food or drink too much sugary drinks.', chinese: '不要吃太多快餐或喝太多含糖饮料。' },
           { id: 's4', english: 'They are bad for your teeth and body.', chinese: '他们对你的牙齿和身体有害。' }
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'The Moon\'s Cool Secrets!',
    desc: '月球藏着好多有趣小秘密，没有空气、能跳得超高，还离地球超远呀！',
    views: '11.16 w',
    tag: '科普知识',
    image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=moon&backgroundColor=6B8EFF',
    content: [
      {
        id: 'p1',
        sentences: [
          { id: 's1', english: 'The moon is very interesting.', chinese: '月球非常有趣。' },
          { id: 's2', english: 'There is no air on the moon, so astronauts have to wear spacesuits.', chinese: '月球上没有空气所以宇航员需要穿宇航服。' }
        ]
      },
      {
        id: 'p2',
        sentences: [
          { id: 's3', english: 'Because the gravity is weaker, you can jump very high on the moon!', chinese: '因为引力非常弱，你可以在月球上跳的很高。' }
        ]
      }
    ]
  }
];

export const questions = [
  {
    id: 1,
    question: "According to the last paragraph, which of the following statements is TRUE?",
    relatedParagraphId: 'p5',
    options: [
      { id: 'A', text: "The water bubbles may cause the sounds." },
      { id: 'B', text: "Scientists know how plants make sounds." },
      { id: 'C', text: "The animals break the air bubbles in the plants." },
      { id: 'D', text: "The air bubbles break in the vascular system." }
    ],
    correctAnswer: 'D'
  },
  {
    id: 2,
    question: "What is the main idea of the passage?",
    relatedParagraphId: 'p2',
    options: [
      { id: 'A', text: "Tomatoes are noisy." },
      { id: 'B', text: "Plants can make sounds when stressed." },
      { id: 'C', text: "Scientists like to cut plants." },
      { id: 'D', text: "Water is important for humans." }
    ],
    correctAnswer: 'B'
  },
  {
    id: 3,
    question: "How many groups of tomato plants did the scientists grow in the study?",
    relatedParagraphId: 'p3',
    options: [
      { id: 'A', text: "One group." },
      { id: 'B', text: "Two groups." },
      { id: 'C', text: "Three groups." },
      { id: 'D', text: "Four groups." }
    ],
    correctAnswer: 'C'
  }
];

export const readAloudData = [
  {
    english: "How do we greet friends?",
    chinese: "我们如何问候朋友？",
    score: 95
  },
  {
    english: "Let's talk",
    chinese: "让我们说说吧",
    score: null, // Indicates active/current
    breakdown: { score: 99, fluency: 99, accuracy: 98, completeness: 100 }
  },
  {
    english: "Hello! I'm Mike Black.",
    chinese: "你好！我是迈克·布莱克。",
    score: null
  },
  {
    english: "Hi! My name is Wu Binbin.",
    chinese: "嗨！我是吴彬彬。",
    score: null
  },
  {
    english: "Nice to meet you.",
    chinese: "见到你很高兴。",
    score: null
  },
  {
    english: "Nice to meet you too.",
    chinese: "见到你（我）也很高兴。",
    score: null
  }
]
