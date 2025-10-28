import { Unit } from '../types';

export const units: Unit[] = [
  // CHAPTER 1. 일상에서 자주 쓰는 기본 표현
  {
    id: 'for-now',
    chapter: 'CHAPTER 1. 일상에서 자주 쓰는 기본 표현',
    emoji: '⏳',
    title: '‘일단은’이라고 말할 때는 for now',
    expression: "for now",
    concept: "'For now'는 '현재로서는', '지금은'이라는 의미로, 미래에는 상황이 바뀔 수 있다는 뉘앙스를 가집니다. 일시적인 상황이나 결정을 말할 때 사용해요.",
    supplement: "비슷한 표현으로 'for the time being'이 있어요. 둘 다 임시적인 상황을 나타낼 때 사용됩니다.",
    examples: [
      "Let's use this for now.",
      "This is all the information I have for now.",
      "For now, let's just focus on finishing this report.",
      "You can stay here for now, but you'll have to find your own place soon."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "다음 중 'For now'의 의미로 가장 적절한 것은?",
        options: [
          { text: "영원히", isCorrect: false },
          { text: "일단은, 현재로서는", isCorrect: true },
          { text: "과거에는", isCorrect: false },
        ],
        explanation: "'For now'는 '현재로서는' 이라는 의미로, 지금의 상황이 일시적임을 나타냅니다."
      },
      {
        difficulty: '중',
        question: "친구가 '우리 저녁 계획 확정할까?'라고 물었을 때, '아직 다른 친구들 의견을 못 물어봤으니 일단 보류하자'는 뉘앙스로 가장 적절한 대답은?",
        options: [
          { text: "No, let's cancel it forever.", isCorrect: false },
          { text: "Let's just keep it open for now.", isCorrect: true },
          { text: "We already decided yesterday.", isCorrect: false },
        ],
        explanation: "'For now'를 사용해서 '일단 지금은' 계획을 확정하지 말고 열어두자는 임시적인 상태를 표현하는 것이 가장 자연스럽습니다."
      },
      {
        difficulty: '상',
        question: "다음 문장 'This solution works, but it's not perfect. We should look for a better one, but let's stick with this _______.'에서 빈칸에 가장 적합한 표현은?",
        options: [
          { text: "for good", isCorrect: false },
          { text: "for now", isCorrect: true },
          { text: "in the past", isCorrect: false },
        ],
        explanation: "현재 해결책이 완벽하지 않지만 '일단은' 이것을 사용하자는 맥락이므로, 일시적인 상황을 나타내는 'for now'가 가장 적절합니다."
      }
    ]
  },
  {
    id: 'for-the-most-part',
    chapter: 'CHAPTER 1. 일상에서 자주 쓰는 기본 표현',
    emoji: '📊',
    title: '100%가 아니라면 For the most part',
    expression: 'For the most part',
    concept: "'For the most part'는 '대체로', '대부분은'이라는 의미로, 100%는 아니지만 거의 그렇다고 말할 때 사용합니다. 예외가 있음을 인정하면서 전반적인 상황을 설명할 때 유용해요.",
    supplement: "'mostly', 'generally', 'in general'과 비슷한 의미를 가지지만, 조금 더 격식 있는 느낌을 줄 수 있습니다.",
    examples: [
      "I enjoyed it for the most part.",
      "For the most part, the attendees were satisfied with the event.",
      "My trip was great for the most part, except for the last day when it rained.",
      "He's a good student for the most part, but he can be lazy sometimes."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'For the most part, the movie was entertaining.' 이 문장의 의미는?",
        options: [
          { text: "영화가 전반적으로 재미있었지만, 약간 지루한 부분도 있었다.", isCorrect: true },
          { text: "영화가 처음부터 끝까지 완벽하게 재미있었다.", isCorrect: false },
          { text: "영화가 전혀 재미없었다.", isCorrect: false },
        ],
        explanation: "'For the most part'는 '대체로', '대부분은' 이라는 뜻으로, 100% 완벽하지는 않았다는 뉘앙스를 포함합니다."
      },
      {
        difficulty: '중',
        question: "새로 이사한 동네에 대한 감상을 말하는 상황. '________, I like my new neighborhood, though the traffic can be bad in the mornings.' 빈칸에 가장 적절한 표현은?",
        options: [
          { text: "Absolutely", isCorrect: false },
          { text: "For the most part", isCorrect: true },
          { text: "Never", isCorrect: false },
        ],
        explanation: "아침 교통 체증이라는 예외적인 단점을 언급하면서도 '대체로' 동네가 마음에 든다는 전반적인 긍정 평가를 하고 있으므로 'For the most part'가 가장 자연스럽습니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'For the most part'의 뉘앙스를 가장 잘못 이해하고 사용한 문장은?",
        options: [
          { text: "For the most part, I agree with your opinion, but I have one concern.", isCorrect: false },
          { text: "The project was a success for the most part.", isCorrect: false },
          { text: "For the most part, every single detail of the plan was executed perfectly.", isCorrect: true },
        ],
        explanation: "'For the most part'는 예외가 있음을 암시하는데, 'every single detail'이 '완벽하게' 실행되었다는 내용은 100% 완벽함을 의미하므로 서로 어울리지 않습니다."
      }
    ]
  },
  {
    id: 'for-a-beginner',
    chapter: 'CHAPTER 1. 일상에서 자주 쓰는 기본 표현',
    emoji: '🤸',
    title: '‘~치고는’이라는 뜻을 가진 전치사 For',
    expression: 'For a beginner',
    concept: "전치사 'For'가 '~치고는'이라는 의미로 쓰일 때, 특정 기준이나 기대치에 비해 뛰어나거나 의외의 결과를 나타낼 때 사용합니다. 주로 칭찬의 뉘앙스를 가집니다.",
    supplement: "'For + [기준]' 형태로 사용됩니다. 예를 들어, 'For a Monday(월요일치고는)', 'For a cheap hotel(저렴한 호텔치고는)' 과 같이 다양하게 활용할 수 있어요.",
    examples: [
      "You're good for a beginner.",
      "This is a great meal for a hospital cafeteria.",
      "It's quite warm for a winter day.",
      "For a first draft, this is very well-written."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'He's very tall for his age.' 이 문장이 의미하는 바는?",
        options: [
          { text: "그는 나이가 아주 많다.", isCorrect: false },
          { text: "그는 자기 나이 또래에 비해 키가 매우 크다.", isCorrect: true },
          { text: "그는 키가 매우 작다.", isCorrect: false },
        ],
        explanation: "'for his age'는 '그의 나이치고는'이라는 의미로, 나이라는 기준에 비해 키가 크다는 것을 강조합니다."
      },
      {
        difficulty: '중',
        question: "친구가 만든 요리를 먹고 '네가 처음 만든 것치고는 정말 맛있다!'라고 칭찬하고 싶을 때 가장 적절한 표현은?",
        options: [
          { text: "This is delicious because you made it.", isCorrect: false },
          { text: "This is really good for your first try!", isCorrect: true },
          { text: "This tastes average.", isCorrect: false },
        ],
        explanation: "'for your first try'는 '처음 시도한 것치고는'이라는 의미로, 기대 이상의 결과에 대해 칭찬하는 뉘앙스를 정확하게 전달합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 전치사 'For'가 '~치고는'의 의미로 사용되지 않은 문장은?",
        options: [
          { text: "She speaks English very well for a non-native speaker.", isCorrect: false },
          { text: "This gift is for you.", isCorrect: true },
          { text: "The car is in great condition for its age.", isCorrect: false },
        ],
        explanation: "'This gift is for you.'에서 'for'는 '~을 위한'이라는 목적의 의미로 사용되었습니다. 나머지 문장에서는 모두 '~치고는'이라는 기준 대비 평가의 의미로 사용되었습니다."
      }
    ]
  },
  {
    id: 'its-not-like',
    chapter: 'CHAPTER 1. 일상에서 자주 쓰는 기본 표현',
    emoji: '🤷‍♀️',
    title: '‘~인 것도 아니잖아’라고 말할 때 쓰는 It’s not like ~',
    expression: "It's not like ~",
    concept: "'It's not like ~'는 어떤 사실에 대해 반박하거나, 상대방의 생각이나 비난이 과장되었음을 지적할 때 사용합니다. '꼭 ~인 것만은 아니잖아'라는 뉘앙스로, 억울함이나 항변의 느낌을 담고 있습니다.",
    supplement: "문장 뒤에 이유를 덧붙여 말하는 경우가 많습니다. 'It's not like I didn't try.' (내가 노력을 안 한 것도 아니잖아.) 처럼요.",
    examples: [
      "It's not like I do that every day.",
      "Don't be so mad. It's not like I lost it on purpose.",
      "Why is everyone staring? It's not like I'm a celebrity.",
      "A: You're late again! B: It's not like the movie has started yet."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'It's not like it's the end of the world.' 이 표현은 어떤 상황에서 사용될까요?",
        options: [
          { text: "매우 심각하고 절망적인 상황", isCorrect: false },
          { text: "별일 아니니 너무 걱정하지 말라고 위로하는 상황", isCorrect: true },
          { text: "세상이 정말로 끝나는 상황", isCorrect: false },
        ],
        explanation: "'세상이 끝나는 것도 아니잖아'라는 의미로, 상대방이 과하게 걱정하거나 좌절하고 있을 때 괜찮다고 안심시키는 표현입니다."
      },
      {
        difficulty: '중',
        question: "친구가 과자 하나 먹었다고 화를 낼 때, '그거 하나 먹었다고 큰일 나는 것도 아니잖아'라고 말하고 싶다면?",
        options: [
          { text: "I will buy you more.", isCorrect: false },
          { text: "It's not like it was the last one.", isCorrect: true },
          { text: "I'm sorry I ate your snack.", isCorrect: false },
        ],
        explanation: "'마지막 남은 과자였던 것도 아니잖아'라는 의미로, 친구의 반응이 과하다는 것을 짚어주며 상황을 해명하는 적절한 표현입니다."
      },
      {
        difficulty: '상',
        question: "다음 대화의 빈칸에 들어갈 가장 적절한 말은? A: 'Why didn't you call me?' B: '__________________. My phone was dead.'",
        options: [
          { text: "It's not like I didn't want to.", isCorrect: true },
          { text: "It's like I hate you.", isCorrect: false },
          { text: "It's not that I was busy.", isCorrect: false },
        ],
        explanation: "'전화하고 싶지 않았던 것도 아니야'라고 말하며, 전화하지 못한 이유(휴대폰 방전)를 덧붙여 자신의 상황을 항변하는 것이 가장 자연스러운 흐름입니다."
      }
    ]
  },
  {
    id: 'otherwise',
    chapter: 'CHAPTER 1. 일상에서 자주 쓰는 기본 표현',
    emoji: '🔄',
    title: 'otherwise의 다양한 의미와 활용',
    expression: 'Otherwise',
    concept: "'Otherwise'는 여러 의미를 가진 아주 유용한 부사입니다. 1) '만약 그렇지 않으면' (if not), 2) '그 점을 제외하면', 3) '그 외에는' 등 문맥에 따라 다양하게 해석됩니다.",
    supplement: "1) 'You should leave now, otherwise you'll be late.' (지금 떠나야 해, 그렇지 않으면 늦을 거야.) 2) 'The engine is a bit noisy, but otherwise the car is fine.' (엔진이 좀 시끄러운 걸 제외하면 차는 괜찮아.)",
    examples: [
      "Otherwise, it's in really good condition.",
      "Finish your homework. Otherwise, you can't watch TV.",
      "He was tired but otherwise unhurt.",
      "The food was terrible, but the service was good otherwise."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'Hurry up, otherwise we'll miss the bus.'에서 'otherwise'의 의미는?",
        options: [
          { text: "다른 방법으로", isCorrect: false },
          { text: "만약 서두르지 않으면", isCorrect: true },
          { text: "그 외에는", isCorrect: false },
        ],
        explanation: "이 문장에서 'otherwise'는 앞선 문장의 조건을 따르지 않을 경우의 결과를 나타내므로 '만약 그렇지 않으면' (if you don't hurry up)의 의미입니다."
      },
      {
        difficulty: '중',
        question: "'The rent is a little high, but _______ the apartment is perfect.' 빈칸에 가장 적절한 단어는?",
        options: [
          { text: "however", isCorrect: false },
          { text: "otherwise", isCorrect: true },
          { text: "therefore", isCorrect: false },
        ],
        explanation: "'월세가 조금 비싼 점을 제외하면' 아파트가 완벽하다는 의미이므로, '그 점 외에는' 이라는 뜻을 가진 'otherwise'가 가장 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'otherwise'가 '다른 방식으로'라는 의미로 사용된 문장은?",
        options: [
          { text: "We must follow the rules, otherwise there will be chaos.", isCorrect: false },
          { text: "He thinks he knows everything, but I think otherwise.", isCorrect: true },
          { text: "My arm was sore, but I felt fine otherwise.", isCorrect: false },
        ],
        explanation: "'I think otherwise.'는 '나는 다르게 생각한다'는 의미입니다. 여기서 'otherwise'는 'in a different way'라는 뜻으로 사용되었습니다. 다른 보기들은 '만약 그렇지 않으면' 또는 '그 외에는' 이라는 의미입니다."
      }
    ]
  },

  // CHAPTER 2. 활용도 높은 핵심 동사구
  {
    id: 'go-over',
    chapter: 'CHAPTER 2. 활용도 높은 핵심 동사구',
    emoji: '🧐',
    title: 'go over의 다양한 의미와 활용',
    expression: 'go over',
    concept: "구동사 'go over'는 여러 의미를 가집니다. 1) '검토하다', '살펴보다' (to review), 2) '(장소를) 방문하다', '가다' (to visit), 3) '반복해서 연습하다' (to rehearse) 등의 의미로 자주 쓰입니다.",
    supplement: "문맥에 따라 의미가 달라지므로, 전체 문장을 잘 파악하는 것이 중요합니다. 예를 들어, 서류나 계획을 'go over' 한다면 '검토하다'는 의미일 가능성이 높습니다.",
    examples: [
      "Does anybody want me to go over the rules again?",
      "Let's go over the main points of the presentation.",
      "I'm going to go over to my friend's house later.",
      "The actors went over their lines before the show."
    ],
    quiz: [
       {
        difficulty: '하',
        question: "'Let's go over the details one more time.' 이 문장에서 'go over'의 의미는?",
        options: [
          { text: "세부사항을 무시하다", isCorrect: false },
          { text: "세부사항을 검토하다", isCorrect: true },
          { text: "세부사항을 넘어가다", isCorrect: false },
        ],
        explanation: "계획이나 서류 등의 'details'를 'go over'한다고 할 때는 '자세히 살펴보고 검토하다'는 의미로 사용됩니다."
      },
      {
        difficulty: '중',
        question: "친구가 'What are you doing this evening?' 이라고 물었을 때, '케빈네 집에 갈 거야'라고 대답하고 싶다면?",
        options: [
          { text: "I need to go over my report.", isCorrect: false },
          { text: "I'm going over to Kevin's place.", isCorrect: true },
          { text: "I think the plan will go over well.", isCorrect: false },
        ],
        explanation: "'go over to a place'는 특정 장소를 방문하거나 건너간다는 의미를 가집니다. 따라서 '케빈네 집에 갈 거야'는 'I'm going over to Kevin's place'가 자연스럽습니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'go over'가 '대중에게 좋은 반응을 얻다'라는 의미로 사용된 문장은?",
        options: [
          { text: "Could you go over my essay for any mistakes?", isCorrect: false },
          { text: "The new policy didn't go over well with the employees.", isCorrect: true },
          { text: "I need to go over the bridge to get to the library.", isCorrect: false },
        ],
        explanation: "'go over well/badly with [someone]'은 '~에게 좋은/나쁜 반응을 얻다'라는 의미의 관용 표현입니다. 여기서는 새로운 정책이 직원들에게 좋은 반응을 얻지 못했다는 의미로 사용되었습니다."
      }
    ]
  },
  {
    id: 'make-sure',
    chapter: 'CHAPTER 2. 활용도 높은 핵심 동사구',
    emoji: '✅',
    title: 'make sure에 대한 오해와 진실',
    expression: 'make sure',
    concept: "'make sure'는 '반드시 ~하도록 하다', '확실히 하다'는 의미입니다. 어떤 일이 확실하게 일어나도록 조치를 취하거나, 사실인지 확인하는 행동을 강조할 때 사용합니다. 단순히 '확인하다(check)'보다 더 강한 책임감과 행동의 뉘앙스를 가집니다.",
    supplement: "'Make sure that + 주어 + 동사' 또는 'Make sure to + 동사' 형태로 자주 사용됩니다. 'Make sure you lock the door.' (문 꼭 잠그도록 해.)",
    examples: [
      "I'll make sure everyone knows.",
      "Please make sure that all the lights are off before you leave.",
      "I just wanted to make sure you got my email.",
      "Make sure to double-check your answers."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'Make sure you bring your passport.' 이 문장의 의도는?",
        options: [
          { text: "여권을 가져왔는지 그냥 물어보는 것", isCorrect: false },
          { text: "반드시 여권을 챙겨오도록 확실히 하라고 당부하는 것", isCorrect: true },
          { text: "여권을 가져오지 말라고 하는 것", isCorrect: false },
        ],
        explanation: "'make sure'는 단순 확인(check)을 넘어 '반드시 ~하도록 조치하다'는 강한 당부의 의미를 담고 있습니다."
      },
      {
        difficulty: '중',
        question: "회의 전에 발표 자료에 문제가 없는지 '확실히 해두고' 싶을 때, 동료에게 뭐라고 말할까요?",
        options: [
          { text: "I will just check the presentation file.", isCorrect: false },
          { text: "I want to make sure there are no issues with the presentation file.", isCorrect: true },
          { text: "I can see the presentation file.", isCorrect: false },
        ],
        explanation: "단순히 보는 것(check/see)이 아니라, 문제가 없다는 것을 '확실히 하고 싶다'는 적극적인 의지를 나타내므로 'make sure'를 사용하는 것이 가장 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'make sure'의 쓰임이 가장 어색한 문장은?",
        options: [
          { text: "I'll make sure the package is sent out today.", isCorrect: false },
          { text: "Could you make sure if the stove is off?", isCorrect: false },
          { text: "I make sure I am handsome in the mirror.", isCorrect: true },
        ],
        explanation: "'make sure'는 어떤 사실을 확인하거나 어떤 행동이 일어나도록 조치하는 데 사용됩니다. 거울을 보고 잘생겼는지 확인하는 것은 개인의 주관적인 판단이므로 'make sure'를 쓰는 것이 어색합니다. 이 경우 'I checked to see if I looked handsome' 등이 더 자연스럽습니다."
      }
    ]
  },
  {
    id: 'keep-up-with',
    chapter: 'CHAPTER 2. 활용도 높은 핵심 동사구',
    emoji: '🏃‍♂️💨',
    title: '이럴 땐 follow 말고 keep up with',
    expression: 'keep up with',
    concept: "'keep up with'는 빠르게 변하는 정보, 트렌드, 또는 사람의 속도에 '뒤처지지 않고 따라가다'는 의미를 가집니다. 단순히 'follow'하는 것보다 지속적인 노력과 속도를 맞추려는 뉘앙스가 강합니다.",
    supplement: "'keep up with the news' (최신 뉴스를 계속 따라가다), 'keep up with the class' (수업 진도를 따라가다) 처럼 정보, 지식, 속도 등 다양한 대상에 사용할 수 있습니다.",
    examples: [
      "We can't keep up with all the changes.",
      "It's hard to keep up with the latest technology.",
      "She walks so fast, I can't keep up with her.",
      "I read magazines to keep up with fashion trends."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'I can't keep up with him.'의 의미로 가장 적절한 것은?",
        options: [
          { text: "나는 그를 이해할 수 없다.", isCorrect: false },
          { text: "그가 너무 빨라서 따라갈 수가 없다.", isCorrect: true },
          { text: "나는 그를 따르고 싶지 않다.", isCorrect: false },
        ],
        explanation: "'keep up with'는 속도나 수준에 뒤처지지 않고 따라가는 것을 의미합니다. 따라서 그가 너무 빨라서 보조를 맞출 수 없다는 뜻입니다."
      },
      {
        difficulty: '중',
        question: "IT 업계의 빠른 변화를 따라가기 어렵다고 말하고 싶을 때 적절한 표현은?",
        options: [
          { text: "It's hard to keep up with the changes in the IT industry.", isCorrect: true },
          { text: "I don't follow the IT industry.", isCorrect: false },
          { text: "I am behind the IT industry.", isCorrect: false },
        ],
        explanation: "빠르게 계속해서 변하는 트렌드나 정보에 뒤처지지 않는다는 뉘앙스는 'keep up with'을 사용하는 것이 가장 자연스럽습니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'keep up with'의 쓰임이 어색한 것은?",
        options: [
          { text: "I need to keep up with my monthly payments.", isCorrect: false },
          { text: "He finds it difficult to keep up with his younger colleagues.", isCorrect: false },
          { text: "Please keep up with the car in front of us.", isCorrect: true },
        ],
        explanation: "앞 차를 단순히 '따라가라'고 할 때는 'follow that car'가 더 자연스럽습니다. 'keep up with'은 주로 정보, 속도, 진도, 유행 등 추상적인 대상이나 사람의 보조를 맞추는 데 사용되며, 물리적으로 특정 차량 하나를 따라가는 상황에서는 어색하게 들릴 수 있습니다."
      }
    ]
  },
  {
    id: 'keep-track-of',
    chapter: 'CHAPTER 2. 활용도 높은 핵심 동사구',
    emoji: '📝',
    title: '이럴 땐 know 말고 keep track of',
    expression: 'keep track of',
    concept: "'keep track of'는 정보나 상황의 변화를 지속적으로 파악하고 기록하여 '놓치지 않고 관리하다'는 의미입니다. 단순히 아는 것(know)을 넘어, 정보를 최신 상태로 유지하려는 노력이 포함되어 있습니다.",
    supplement: "반대말은 'lose track of'로, '~을 놓치다', '~에 대한 정보를 잃다'는 의미입니다. 'I lost track of time.' (시간 가는 줄 몰랐어.)",
    examples: [
      "This app keeps track of your location.",
      "It's hard to keep track of all my appointments.",
      "I use a spreadsheet to keep track of my expenses.",
      "She has so many friends, I can't keep track of them all."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'I need to keep track of my spending.' 이 문장의 의미는?",
        options: [
          { text: "나는 돈 쓰는 것을 좋아한다.", isCorrect: false },
          { text: "내가 돈을 어디에 얼마나 쓰는지 계속 파악하고 관리해야 한다.", isCorrect: true },
          { text: "나는 돈을 얼마나 썼는지 잊어버렸다.", isCorrect: false },
        ],
        explanation: "'keep track of'는 지속적으로 정보를 파악하고 관리하는 것을 의미하므로, 지출 내역을 계속 기록하고 관리해야 한다는 뜻입니다."
      },
      {
        difficulty: '중',
        question: "친구가 너무 바빠서 약속을 자주 잊어버릴 때, '너 약속들을 잘 관리해야겠다'라고 조언하고 싶다면?",
        options: [
          { text: "You should know your appointments.", isCorrect: false },
          { text: "You need to keep better track of your appointments.", isCorrect: true },
          { text: "You lose your appointments.", isCorrect: false },
        ],
        explanation: "단순히 아는 것을 넘어, 여러 약속들을 놓치지 않고 관리해야 한다는 뉘앙스를 전달하기 위해서는 'keep track of'를 사용하는 것이 가장 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'keep track of'와 그 반대말인 'lose track of'가 모두 자연스럽게 사용될 수 있는 대상은?",
        options: [
          { text: "a person's name", isCorrect: false },
          { text: "the number of books you've read", isCorrect: true },
          { text: "the fact that the earth is round", isCorrect: false },
        ],
        explanation: "읽은 책의 수는 계속 변하고 누적되므로, 이를 계속 기록하고 파악할 수도 있고(keep track of), 너무 많아져서 몇 권인지 잊어버릴 수도(lose track of) 있습니다. 사람 이름이나 변하지 않는 사실은 'forget' 또는 'remember'를 사용하는 것이 더 자연스럽습니다."
      }
    ]
  },
  {
    id: 'its-about',
    chapter: 'CHAPTER 2. 활용도 높은 핵심 동사구',
    emoji: '🎯',
    title: '‘~이 중요하다’라고 말할 때 쓰는 It’s about ~',
    expression: "It's about ~",
    concept: "'It's about ~'는 '~이 핵심이다', '~이 중요하다'는 의미로, 어떤 일의 가장 본질적이거나 중요한 부분을 강조할 때 사용됩니다. 'It's not about A, it's about B.' (A가 중요한 게 아니라, B가 중요한 거야.) 형태로 자주 쓰여요.",
    supplement: "'What matters is ~' 와 비슷한 의미로 사용할 수 있습니다. 문제의 본질을 짚어줄 때 아주 유용한 표현입니다.",
    examples: [
      "It's not about money.",
      "Winning is great, but it's about having fun.",
      "It's not about being the best, it's about doing your best.",
      "For me, it's all about the experience."
    ],
    quiz: [
       {
        difficulty: '하',
        question: "'It's not about the destination, it's about the journey.' 이 문장이 강조하는 것은?",
        options: [
          { text: "목적지에 도착하는 것이 가장 중요하다.", isCorrect: false },
          { text: "목적지보다는 과정(여정)이 더 중요하다.", isCorrect: true },
          { text: "목적지와 과정 둘 다 중요하지 않다.", isCorrect: false },
        ],
        explanation: "'not about A, it's about B' 구문은 A가 아니라 B가 핵심이고 중요하다는 것을 강조하는 표현입니다."
      },
      {
        difficulty: '중',
        question: "팀 프로젝트에서 팀원들이 사소한 것에만 집중하고 있을 때, '여러분, 중요한 건 우리가 협력하는 거예요!' 라고 말하고 싶다면?",
        options: [
          { text: "Guys, it's about working together as a team.", isCorrect: true },
          { text: "Guys, let's focus on small details.", isCorrect: false },
          { text: "Guys, who is the leader here?", isCorrect: false },
        ],
        explanation: "상황의 핵심, 즉 가장 중요한 것이 '팀으로서 함께 일하는 것'임을 강조하기 위해 'It's about ~' 표현을 사용하는 것이 가장 효과적입니다."
      },
      {
        difficulty: '상',
        question: "다음 대화의 흐름상 빈칸에 가장 어울리는 문장은? A: 'I can't believe I only got second place.' B: 'Hey, ___________________. You broke your personal record!'",
        options: [
          { text: "it's not about winning or losing", isCorrect: true },
          { text: "it's all about the prize money", isCorrect: false },
          { text: "it's about how others see you", isCorrect: false },
        ],
        explanation: "2등을 해서 실망한 친구에게 '이기고 지는 게 중요한 게 아니야'라고 말하며, 개인 신기록을 세운 것의 가치를 일깨워주는 것이 가장 적절한 위로입니다. 'It's not about ~' 구문이 이 뉘앙스를 잘 전달합니다."
      }
    ]
  },
  {
    id: 'do-a-good-job-of',
    chapter: 'CHAPTER 2. 활용도 높은 핵심 동사구',
    emoji: '👍',
    title: '‘~을 잘한다’라고 말할 때 쓰는 do a good job of + 동사ing',
    expression: 'do a good job of + V-ing',
    concept: "'do a good job of doing something'은 특정 행동이나 임무를 '성공적으로 잘 해내다'라는 의미입니다. 단순히 'be good at'이 능력을 말한다면, 이 표현은 특정 상황에서의 훌륭한 수행 결과를 칭찬할 때 사용됩니다.",
    supplement: "'of' 다음에는 동명사(V-ing)가 온다는 점을 기억하세요! 'He did a great job of fixing the car.' (그는 차를 훌륭하게 잘 고쳤다.)",
    examples: [
      "He does a good job of managing his money.",
      "The movie does a good job of explaining a difficult topic.",
      "She did a good job of keeping everyone calm.",
      "They've done a really good job of renovating the house."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'The author did a good job of creating memorable characters.' 이 문장의 뜻은?",
        options: [
          { text: "작가는 기억에 남는 캐릭터를 만드는 능력이 부족하다.", isCorrect: false },
          { text: "작가가 기억에 남는 캐릭터들을 성공적으로 잘 만들어냈다.", isCorrect: true },
          { text: "작가는 캐릭터를 만들려고 노력했다.", isCorrect: false },
        ],
        explanation: "'did a good job of creating'은 '만들어내는 일을 잘 수행했다'는 의미로, 결과에 대한 긍정적인 평가를 나타냅니다."
      },
      {
        difficulty: '중',
        question: "복잡한 상황을 간결하게 설명해준 친구에게 '설명 잘했다!'라고 칭찬하고 싶을 때 적절한 표현은?",
        options: [
          { text: "You are good at explanations.", isCorrect: false },
          { text: "You did a good job of explaining the situation.", isCorrect: true },
          { text: "You explained the situation.", isCorrect: false },
        ],
        explanation: "친구가 방금 '설명하는 행위'를 훌륭하게 해낸 그 결과에 대해 칭찬하는 것이므로, 'do a good job of + V-ing'를 사용하는 것이 가장 구체적이고 자연스럽습니다."
      },
      {
        difficulty: '상',
        question: "다음 중 문법적으로나 의미적으로 가장 어색한 문장은?",
        options: [
          { text: "The government needs to do a better job of listening to the people.", isCorrect: false },
          { text: "He does a good job of to be a leader.", isCorrect: true },
          { text: "She did a terrible job of hiding her surprise.", isCorrect: false },
        ],
        explanation: "전치사 'of' 다음에는 동명사(V-ing) 형태가 와야 합니다. 'to be'는 to부정사이므로 'of being a leader'라고 해야 올바른 문장이 됩니다."
      }
    ]
  },
  {
    id: 'make-use-of',
    chapter: 'CHAPTER 2. 활용도 높은 핵심 동사구',
    emoji: '♻️',
    title: '이럴 땐 use말고 make use of',
    expression: 'make use of',
    concept: "'make use of'는 '을 잘 활용하다', '유용하게 이용하다'는 의미입니다. 단순히 'use(사용하다)'보다 더 적극적으로, 잠재된 가치를 최대한 이끌어내어 효율적으로 사용한다는 뉘앙스를 가집니다.",
    supplement: "특히 제한된 자원이나 기회를 최대한 활용할 때 자주 사용됩니다. 'We should make better use of our time.' (우리는 시간을 더 잘 활용해야 해.)",
    examples: [
      "We can make use of the leftover later.",
      "You should make use of the gym membership you're paying for.",
      "The company failed to make good use of its assets.",
      "She knows how to make use of her connections."
    ],
    quiz: [
       {
        difficulty: '하',
        question: "'Let's make use of this sunny weather and go for a picnic.' 이 문장의 뉘앙스는?",
        options: [
          { text: "날씨를 그냥 사용하자.", isCorrect: false },
          { text: "이 좋은 날씨라는 기회를 잘 활용해서 피크닉을 가자.", isCorrect: true },
          { text: "날씨 때문에 피크닉을 가야 한다.", isCorrect: false },
        ],
        explanation: "'make use of'는 좋은 날씨라는 기회를 그냥 흘려보내지 않고 적극적으로 활용하자는 긍정적이고 효율적인 뉘앙스를 담고 있습니다."
      },
      {
        difficulty: '중',
        question: "도서관의 방대한 자료를 학생들이 잘 이용하면 좋겠다고 말할 때, '학생들이 도서관을 잘 활용했으면 좋겠어요.'를 영어로 표현한다면?",
        options: [
          { text: "I hope students use the library.", isCorrect: false },
          { text: "I hope students make good use of the library.", isCorrect: true },
          { text: "I hope students go to the library.", isCorrect: false },
        ],
        explanation: "단순히 도서관을 사용하는 것을 넘어, 그곳의 자원을 유용하고 적극적으로 이용한다는 의미를 강조하려면 'make good use of'가 가장 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'make use of'를 사용하기에 가장 적절한 상황은?",
        options: [
          { text: "펜을 사용해서 글씨를 쓰는 상황", isCorrect: false },
          { text: "남은 자투리 천을 모아 아름다운 조각보를 만드는 상황", isCorrect: true },
          { text: "컴퓨터 전원 버튼을 눌러 켜는 상황", isCorrect: false },
        ],
        explanation: "버려질 수도 있었던 자투리 천의 잠재력을 최대한 활용하여 새로운 가치를 만들어내는 상황이야말로 'make use of'의 의미를 가장 잘 보여줍니다. 펜이나 전원 버튼을 사용하는 것은 일반적인 'use'에 해당합니다."
      }
    ]
  },

  // CHAPTER 3. 의미를 더 풍부하게 만드는 표현
  {
    id: 'worth-of',
    chapter: 'CHAPTER 3. 의미를 더 풍부하게 만드는 표현',
    emoji: '💰',
    title: '‘어치’를 말할 때 쓰는 worth of',
    expression: 'worth of',
    concept: "'[금액]'s worth of [명사]'는 '~어치의'라는 의미로, 특정 금액에 해당하는 양이나 가치를 나타낼 때 사용합니다. 'ten dollars' worth of gas'는 '10달러어치의 주유'를 의미합니다.",
    supplement: "금액 뿐만 아니라 시간에도 사용할 수 있습니다. 'a few hours' worth of work'는 '몇 시간 분량의 일'이라는 뜻입니다.",
    examples: [
      "I bought ten-thousand-won's worth of apples.",
      "Could I get twenty dollars' worth of regular unleaded, please?",
      "We have about a month's worth of food supplies.",
      "He caused thousands of dollars' worth of damage."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'Can I get five dollars' worth of lottery tickets?' 이 문장의 뜻은?",
        options: [
          { text: "복권 5장을 주세요.", isCorrect: false },
          { text: "5달러어치의 복권을 주세요.", isCorrect: true },
          { text: "5달러짜리 복권을 주세요.", isCorrect: false },
        ],
        explanation: "'five dollars' worth of'는 '5달러에 해당하는 만큼'의 양을 의미합니다. 복권 가격에 따라 장수는 달라질 수 있습니다."
      },
      {
        difficulty: '중',
        question: "정전 대비를 위해 '며칠 분량의 물'을 사두었다고 말하고 싶을 때, 영어로 어떻게 표현할까요?",
        options: [
          { text: "We bought a few days of water.", isCorrect: false },
          { text: "We bought a few days' worth of water.", isCorrect: true },
          { text: "We bought water for a few days.", isCorrect: false },
        ],
        explanation: "'며칠 동안 마실 수 있는 분량'의 물이라는 의미를 가장 정확하게 표현하는 것은 'a few days' worth of water'입니다. 'for a few days'도 가능하지만, 'worth of'가 '분량'의 느낌을 더 잘 살려줍니다."
      },
      {
        difficulty: '상',
        question: "다음 중 문법적으로 틀린 문장은?",
        options: [
          { text: "She ate three dollars' worth of candy.", isCorrect: false },
          { text: "I need a worth of your two hours' advice.", isCorrect: true },
          { text: "The museum contains millions of dollars' worth of art.", isCorrect: false },
        ],
        explanation: "표현의 순서가 잘못되었습니다. '[시간/금액]'s worth of [명사]' 순서로 와야 하므로, 'two hours' worth of your advice' (당신의 두 시간짜리 조언) 라고 해야 합니다."
      }
    ]
  },
  {
    id: 'depend-on',
    chapter: 'CHAPTER 3. 의미를 더 풍부하게 만드는 표현',
    emoji: '🤔',
    title: '변수나 상황에 따라 달라진다는 의미의 depend on',
    expression: 'depend on',
    concept: "'depend on'은 '에 따라 다르다', '~에 달려 있다'는 의미로, 어떤 결과나 상황이 특정 조건이나 변수에 의해 결정될 때 사용합니다. 확답을 주기 어려울 때 자주 쓰는 표현입니다.",
    supplement: "A: 'Are you coming to the party?' (파티에 올 거야?) B: 'It depends on my schedule.' (내 스케줄에 따라 달라.) 처럼 대화에서 아주 유용하게 쓰입니다.",
    examples: [
      "It depends on the price.",
      "Our picnic plans depend on the weather.",
      "A: How long will it take? B: It depends on the traffic.",
      "Whether we succeed or not depends on our effort."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'It depends on you.' 이 말의 의미는?",
        options: [
          { text: "나는 너를 믿는다.", isCorrect: false },
          { text: "그것은 너에게 달려있다. (네 결정에 따르겠다.)", isCorrect: true },
          { text: "나는 너에게 의존한다.", isCorrect: false },
        ],
        explanation: "'depend on'이 사람에게 쓰일 때는 '~에게 의존하다'는 의미도 있지만, 이 문맥에서는 '결정이 너에게 달려있다'는 의미로 더 자주 사용됩니다."
      },
      {
        difficulty: '중',
        question: "친구가 '주말에 뭐 할거야?'라고 물었을 때, '아직 몰라, 날씨 보고 정하려고.' 라고 대답하고 싶다면?",
        options: [
          { text: "I don't know, I will see the weather.", isCorrect: false },
          { text: "I'm not sure yet. It depends on the weather.", isCorrect: true },
          { text: "My weekend is the weather.", isCorrect: false },
        ],
        explanation: "주말 계획이 '날씨'라는 변수에 따라 결정된다는 의미이므로 'It depends on the weather'가 가장 자연스럽고 정확한 표현입니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'depend on'의 의미가 나머지 셋과 다른 하나는?",
        options: [
          { text: "The success of this project depends on teamwork.", isCorrect: false },
          { text: "Children depend on their parents for food and shelter.", isCorrect: true },
          { text: "The menu depends on what's fresh at the market.", isCorrect: false },
          { text: "The cost of the ticket depends on when you book.", isCorrect: false },
        ],
        explanation: "나머지 세 보기는 결과가 변수에 '달려있다'는 의미이지만, 'Children depend on their parents...'는 아이들이 생존을 위해 부모에게 '의존한다', '기댄다'는 의미로 사용되었습니다."
      }
    ]
  },
  {
    id: 'on-some-level',
    chapter: 'CHAPTER 3. 의미를 더 풍부하게 만드는 표현',
    emoji: '🤫',
    title: '정도나 수준을 표현해주는 on some level',
    expression: 'on some level',
    concept: "'on some level'은 '어느 정도는', '어떤 면에서는'이라는 의미입니다. 명확하게 인식하지는 못하더라도, 무의식적으로나 부분적으로는 그렇다는 것을 인정할 때 사용합니다.",
    supplement: "'deep down(마음속 깊은 곳에서는)'과 비슷한 뉘앙스를 가집니다. 겉으로 드러나는 생각이나 감정과 다른, 내면의 무언가를 이야기할 때 유용합니다.",
    examples: [
      "I think we all knew it on some level.",
      "On some level, I feel responsible for what happened.",
      "He tried to hide it, but on some level, he was scared.",
      "She didn't want to admit it, but on some level, she agreed with me."
    ],
    quiz: [
       {
        difficulty: '하',
        question: "'On some level, I knew he was lying.' 이 문장의 의미는?",
        options: [
          { text: "나는 그가 거짓말하는 것을 처음부터 확실히 알고 있었다.", isCorrect: false },
          { text: "정확히 꼬집어 말할 순 없지만, 나는 어느 정도 그가 거짓말하고 있음을 느꼈다.", isCorrect: true },
          { text: "나는 그가 거짓말하는 것을 전혀 몰랐다.", isCorrect: false },
        ],
        explanation: "'on some level'은 명확하고 의식적인 앎이 아니라, 무의식적이거나 부분적인, 막연한 수준의 앎을 나타냅니다."
      },
      {
        difficulty: '중',
        question: "겉으로는 화를 내고 있지만, 마음 한편으로는 친구의 행동을 이해할 때. '어떤 면에서는, 네가 왜 그랬는지 이해가 돼.'",
        options: [
          { text: "I totally understand why you did that.", isCorrect: false },
          { text: "On some level, I understand why you did that.", isCorrect: true },
          { text: "I will never understand you.", isCorrect: false },
        ],
        explanation: "전적으로 동의하거나 이해하는 것은 아니지만, '어떤 면에서는', '어느 정도는' 이해한다는 복합적인 감정을 표현할 때 'on some level'이 매우 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'on some level'을 사용하기에 가장 적절하지 않은 상황은?",
        options: [
          { text: "이성적으로는 아니라고 생각하지만, 감정적으로는 어느 정도 끌리는 상황.", isCorrect: false },
          { text: "결정적인 증거는 없지만, 범인일 것이라고 막연히 짐작하는 상황.", isCorrect: false },
          { text: "1 더하기 1은 2라는 것을 아는 상황.", isCorrect: true },
        ],
        explanation: "'1+1=2'는 명백하고 논리적인 사실이므로, '어느 정도는' 그렇다고 말하는 것이 매우 어색합니다. 'on some level'은 주로 감정, 직감, 무의식 등 불분명한 영역에 대해 말할 때 사용됩니다."
      }
    ]
  },

  // CHAPTER 4. 뉘앙스가 살아나는 한끗 표현
  {
    id: 'theres-a-part-of-me',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '🎭',
    title: '내적 갈등을 표현해주는 there’s a part of me that ~',
    expression: "there's a part of me that ~",
    concept: "'there's a part of me that ~'은 '내 마음 한구석에는 ~한 마음이 있다'는 의미로, 복합적인 감정이나 내적 갈등을 표현할 때 사용합니다. 전체 마음이 그런 것은 아니지만, 일부분은 그렇다는 뉘앙스를 전달합니다.",
    supplement: "주로 상반되는 두 가지 감정을 동시에 이야기할 때 유용합니다. 'There's a part of me that wants to go, but another part of me thinks I should stay.'",
    examples: [
      "There's a part of me that feels guilty.",
      "There's a part of me that misses him.",
      "Even though I was angry, there was a part of me that understood his situation.",
      "There's a part of me that wants to quit my job and travel the world."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'There's a part of me that wants to stay.'의 의미는?",
        options: [
          { text: "나는 무조건 머무르고 싶다.", isCorrect: false },
          { text: "내 마음 한편에는 머무르고 싶은 마음이 있다.", isCorrect: true },
          { text: "나는 절대로 머무르고 싶지 않다.", isCorrect: false },
        ],
        explanation: "전부 다 그런 것은 아니지만, 마음의 '일부'는 머무르고 싶어한다는 복합적인 심경을 나타내는 표현입니다."
      },
      {
        difficulty: '중',
        question: "새로운 도전을 하는 것이 두렵지만, 마음 한편으로는 설레는 감정을 표현하고 싶을 때. '_______ is excited about this new challenge.'",
        options: [
          { text: "All of me", isCorrect: false },
          { text: "There's a part of me that", isCorrect: true },
          { text: "I think I'm", isCorrect: false },
        ],
        explanation: "두려움과 설렘이 공존하는 내적 갈등 상황을 표현하는 데 'There's a part of me that ~'이 가장 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 문장과 뉘앙스가 가장 다른 것은? 'There's a part of me that agrees with you.'",
        options: [
          { text: "I agree with you on some level.", isCorrect: false },
          { text: "I'm not 100% sure, but I lean towards your opinion.", isCorrect: false },
          { text: "I wholeheartedly agree with you without any doubt.", isCorrect: true },
        ],
        explanation: "'wholeheartedly(진심으로, 전적으로)'는 의심이나 다른 마음 없이 100% 동의한다는 의미이므로, 마음의 '일부'만 그렇다는 'There's a part of me'와는 뉘앙스가 완전히 다릅니다."
      }
    ]
  },
  {
    id: 'one-of-those',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '😫',
    title: '‘그런’을 표현해주는 one of those',
    expression: 'one of those',
    concept: "'one of those ~'는 '흔히 있는 ~ 중 하나', '전형적인 ~'라는 의미입니다. 굳이 길게 설명하지 않아도 듣는 사람이 '아, 그런 거'하고 알만한 흔하거나 특정 유형의 상황, 사람, 사물을 묘사할 때 사용합니다.",
    supplement: "'It's just one of those days.'는 '오늘따라 되는 일이 없는 그런 날'이라는 의미의 관용구로 자주 쓰입니다.",
    examples: [
      "It's one of those days.",
      "He's one of those people who always complains.",
      "This is one of those movies you have to watch twice.",
      "It was one of those awkward silences."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'She's one of those people who are always cheerful.' 이 문장의 의미는?",
        options: [
          { text: "그녀는 가끔 명랑하다.", isCorrect: false },
          { text: "그녀는 '언제나 명랑한 유형의' 사람이다.", isCorrect: true },
          { text: "그녀는 유일하게 명랑한 사람이다.", isCorrect: false },
        ],
        explanation: "'one of those people'은 '그런 유형의 사람들 중 한 명'이라는 뜻으로, 그녀의 특징을 일반적인 한 유형으로 설명하고 있습니다."
      },
      {
        difficulty: '중',
        question: "회의가 지루하고 끝이 안 날 때, 동료에게 '아, 또 그런 회의네' 라고 넌지시 말하고 싶다면?",
        options: [
          { text: "This is a new type of meeting.", isCorrect: false },
          { text: "It's one of those meetings that never seems to end.", isCorrect: true },
          { text: "I love this meeting.", isCorrect: false },
        ],
        explanation: "굳이 설명하지 않아도 서로 알 만한 '길고 지루한 회의'의 전형임을 나타내기 위해 'one of those meetings'를 사용하는 것이 자연스럽습니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'one of those'를 사용하기에 가장 어색한 상황은?",
        options: [
          { text: "한 입 먹으면 잊을 수 없는, 그런 맛을 설명할 때.", isCorrect: false },
          { text: "이름은 기억 안 나지만 얼굴은 익숙한, 그런 배우를 말할 때.", isCorrect: false },
          { text: "역사상 전례가 없고 앞으로도 없을, 매우 독특한 사건을 설명할 때.", isCorrect: true },
        ],
        explanation: "'one of those'는 '흔히 있는 것 중 하나', '전형적인'이라는 의미를 가지므로, 유일무이하고 독특한 대상을 설명하는 데는 적합하지 않습니다."
      }
    ]
  },
  {
    id: 'in-and-of-itself',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '💎',
    title: '그 자체만 놓고 본다고 강조할 땐 in and of itself',
    expression: 'in and of itself',
    concept: "'in and of itself'는 '그 자체만으로', '본질적으로'라는 의미입니다. 다른 외부 요인이나 맥락을 제외하고, 오직 그 대상 하나만을 독립적으로 놓고 볼 때 그렇다는 점을 강조할 때 사용합니다.",
    supplement: "격식 있는 표현으로, 주로 어떤 아이디어나 사실의 핵심적인 가치나 특성을 논할 때 사용됩니다.",
    examples: [
      "It's not a bad idea in and of itself.",
      "The technology, in and of itself, is not harmful.",
      "Money, in and of itself, cannot make you happy.",
      "The act in and of itself was not illegal, but its consequences were disastrous."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'The plan, in and of itself, is solid.'의 의미는?",
        options: [
          { text: "그 계획은 다른 계획들과 비교했을 때 괜찮다.", isCorrect: false },
          { text: "그 계획 자체만 놓고 보면 탄탄하다.", isCorrect: true },
          { text: "그 계획은 전반적으로 문제가 많다.", isCorrect: false },
        ],
        explanation: "'in and of itself'는 다른 요소를 배제하고, 그 계획의 본질적인 내용만을 평가할 때 탄탄하다는 것을 강조합니다."
      },
      {
        difficulty: '중',
        question: "어떤 약에 대해 이야기하며, '그 약 자체는 위험하지 않지만, 다른 약과 함께 복용하면 문제가 될 수 있다.'고 말하고 싶을 때.",
        options: [
          { text: "The medicine is dangerous.", isCorrect: false },
          { text: "The medicine, in and of itself, is not dangerous.", isCorrect: true },
          { text: "The medicine is sometimes dangerous.", isCorrect: false },
        ],
        explanation: "다른 약과 함께 복용하는 '외부 요인'을 제외하고, 약 '그 자체'의 특성만을 이야기하는 상황이므로 'in and of itself'가 가장 정확한 표현입니다."
      },
      {
        difficulty: '상',
        question: "다음 문장의 빈칸에 'in and of itself'를 넣었을 때 가장 어색한 것은?",
        options: [
          { text: "Winning the lottery, ________, doesn't guarantee a happy life.", isCorrect: false },
          { text: "A high salary, ________, is a good reason to take the job.", isCorrect: false },
          { text: "The movie, ________, was boring because the popcorn was stale.", isCorrect: true },
        ],
        explanation: "영화가 지루했던 이유가 '맛없는 팝콘'이라는 외부 요인 때문이라고 말하고 있으므로, 영화 '그 자체만'을 놓고 평가하는 'in and of itself'와는 논리적으로 맞지 않습니다."
      }
    ]
  },
  {
    id: 'for-a-change',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '新鮮',
    title: '평소와 다른 걸 시도한다는 의미를 가진 for a change',
    expression: 'for a change',
    concept: "'for a change'는 '기분 전환으로', '평소와 다르게'라는 의미입니다. 늘 하던 것에서 벗어나 새로운 것을 시도하여 신선한 변화를 주고 싶을 때 사용합니다.",
    supplement: "문장의 끝에 위치하는 경우가 많습니다. 'Let's eat out for a change.' (맨날 집에서 먹으니 기분 전환으로 외식하자.)",
    examples: [
      "I'm going to do some reading for a change.",
      "Let's stay home tonight for a change.",
      "It's nice to see you in a good mood for a change.",
      "Why don't you try being quiet for a change?"
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'Let's take a bus for a change.' 이 문장을 말하는 사람의 평소 습관은?",
        options: [
          { text: "항상 버스를 탄다.", isCorrect: false },
          { text: "보통 버스를 타지 않는다 (지하철을 타거나 걸어 다닌다).", isCorrect: true },
          { text: "버스를 타본 적이 없다.", isCorrect: false },
        ],
        explanation: "'for a change'는 '평소와는 다르게'라는 의미이므로, 이 사람은 보통 버스를 이용하지 않는다는 것을 알 수 있습니다."
      },
      {
        difficulty: '중',
        question: "매일 커피만 마시는 친구에게 '가끔은 차도 좀 마셔봐'라고 제안하고 싶을 때.",
        options: [
          { text: "You should always drink tea.", isCorrect: false },
          { text: "How about drinking some tea for a change?", isCorrect: true },
          { text: "You drink coffee every day.", isCorrect: false },
        ],
        explanation: "매일 커피를 마시는 습관에서 벗어나 '변화를 주기 위해' 차를 마셔보라는 권유이므로 'for a change'가 가장 적절한 뉘앙스를 전달합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'for a change'의 사용이 가장 자연스러운 문장은?",
        options: [
          { text: "I woke up at 7 AM today as usual, for a change.", isCorrect: false },
          { text: "He was late again. It's nice that he's on time for a change.", isCorrect: false },
          { text: "I usually cook Italian food, but I'm going to try Thai food tonight for a change.", isCorrect: true },
        ],
        explanation: "'for a change'는 평소와 다른 '새로운' 행동에 대해 사용됩니다. 1번은 평소와 같은 행동, 2번은 다른 사람의 행동에 대한 평가이므로 어색합니다. 3번은 평소의 요리 습관에서 벗어나는 새로운 시도이므로 가장 자연스럽습니다."
      }
    ]
  },
  {
    id: 'pull-off',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '🎩🐇',
    title: '정말 어렵고 까다로운 일을 해냈다는 뜻을 가진 pull off',
    expression: 'pull off',
    concept: "'pull off'는 '(어려운 일, 계획 등을) 성공적으로 해내다', '성사시키다'는 의미입니다. 단순히 성공하는 것을 넘어, 성공하기 힘들 것이라고 예상됐던 어려운 과제를 보기 좋게 해냈을 때의 놀라움과 감탄의 뉘앙스를 담고 있습니다.",
    supplement: "주로 어려운 프로젝트, 깜짝 파티, 힘든 협상, 불가능해 보이는 묘기 등을 성공시켰을 때 사용합니다.",
    examples: [
      "Can you really pull that off?",
      "It was a difficult performance, but she pulled it off flawlessly.",
      "I can't believe we pulled off the surprise party without her knowing.",
      "The team pulled off an unexpected victory in the final minutes."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'He pulled it off.'라는 말을 들었을 때, 그가 해낸 일은 어떤 종류의 일일까요?",
        options: [
          { text: "아주 쉽고 간단한 일", isCorrect: false },
          { text: "어렵고 도전적인 일", isCorrect: true },
          { text: "일상적이고 반복적인 일", isCorrect: false },
        ],
        explanation: "'pull off'는 쉽지 않은 일을 성공적으로 해냈다는 의미를 내포하고 있습니다."
      },
      {
        difficulty: '중',
        question: "마감 기한이 매우 촉박한 프로젝트를 팀이 성공적으로 마쳤을 때, '우리 팀이 해냈어!'라고 감탄하며 말하고 싶다면?",
        options: [
          { text: "Our team just did the project.", isCorrect: false },
          { text: "I can't believe our team pulled it off!", isCorrect: true },
          { text: "Our team finished the project.", isCorrect: false },
        ],
        explanation: "촉박한 마감이라는 어려운 조건 속에서 성공했다는 놀라움과 성취감을 표현하기에 'pull it off'가 가장 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'pull off'를 사용하기에 가장 어색한 행동은?",
        options: [
          { text: "두 개의 다른 색 양말을 패션으로 소화해내다 (pull off a look)", isCorrect: false },
          { text: "힘든 협상을 성공적으로 이끌어내다 (pull off a deal)", isCorrect: false },
          { text: "아침에 일어나서 잠자리를 정돈하다 (pull off making the bed)", isCorrect: true },
        ],
        explanation: "잠자리를 정돈하는 것은 어렵거나 도전적인 과제가 아니므로 'pull off'를 사용하는 것이 과장되고 어색합니다. 이 표현은 성공이 불확실해 보였던 일에 사용됩니다."
      }
    ]
  },
  {
    id: 'just-the-thing',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '🎯',
    title: '조건에 딱 맞는다는 걸 강조해주는 just the thing',
    expression: 'just the thing',
    concept: "'just the thing'은 '바로 그거야!', '안성맞춤인 것'이라는 의미입니다. 특정 상황이나 목적, 필요에 완벽하게 들어맞는 해결책이나 물건을 찾았을 때 사용합니다. 'just what I needed'와 비슷한 뉘앙스입니다.",
    supplement: "'just the right thing'이라고도 표현할 수 있습니다. 감탄의 어조로 말하는 경우가 많습니다.",
    examples: [
      "I got just the thing.",
      "A cup of hot tea is just the thing on a cold day.",
      "This tool is just the thing for fixing the loose handle.",
      "Thank you, this is just the thing I was looking for!"
    ],
    quiz: [
      {
        difficulty: '하',
        question: "친구가 목이 아프다고 할 때, 따뜻한 꿀물을 주며 '이게 딱 좋을 거야'라고 말한다면?",
        options: [
          { text: "This is a thing for you.", isCorrect: false },
          { text: "This is just the thing for your sore throat.", isCorrect: true },
          { text: "This is good.", isCorrect: false },
        ],
        explanation: "목 아픈 상황에 '딱 맞는', '안성맞춤인' 해결책이라는 의미를 강조하기 위해 'just the thing'이 가장 좋은 표현입니다."
      },
      {
        difficulty: '중',
        question: "복잡한 문제를 해결할 기발한 아이디어가 떠올랐을 때, 스스로에게 감탄하며 할 수 있는 말은?",
        options: [
          { text: "I have an idea.", isCorrect: false },
          { text: "This idea might work.", isCorrect: false },
          { text: "Aha! This idea is just the thing!", isCorrect: true },
        ],
        explanation: "그 아이디어가 현재 문제 상황에 완벽한 해결책이라는 확신과 만족감을 표현하기에 'just the thing'이 매우 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 대화의 빈칸에 들어갈 말로 가장 적절한 것은? A: 'I need a special gift for my mom.' B: 'I saw a beautiful handmade scarf downtown. It could be ________.'",
        options: [
          { text: "a thing", isCorrect: false },
          { text: "just the thing", isCorrect: true },
          { text: "something", isCorrect: false },
        ],
        explanation: "엄마를 위한 '특별한' 선물을 찾는 A의 필요에 B가 본 스카프가 '안성맞춤'일 것이라고 제안하는 상황이므로 'just the thing'이 가장 좋습니다."
      }
    ]
  },
  {
    id: 'very',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '☝️',
    title: 'very의 다양한 의미와 활용',
    expression: 'the very ~',
    concept: "'very'는 '매우'라는 부사로 가장 흔히 쓰이지만, 명사 앞에서 정관사 'the'와 함께 쓰이면 '바로 그'라는 의미의 형용사가 됩니다. 특정 대상임을 강조하여 다른 것이 아닌 '바로 그것'임을 나타낼 때 사용합니다.",
    supplement: "최상급을 강조할 때도 쓰입니다. 'the very best' (단연 최고). 시간이나 장소의 처음과 끝을 강조할 때도 사용됩니다. 'the very beginning' (바로 그 시작), 'the very end' (맨 끝)",
    examples: [
      "Let's start from the very beginning.",
      "This is the very restaurant I was telling you about.",
      "You are the very person I wanted to see.",
      "He lives at the very top of that building."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'This is the very spot where it happened.'의 의미는?",
        options: [
          { text: "이곳은 매우 좋은 장소이다.", isCorrect: false },
          { text: "바로 이곳이 그 일이 일어났던 장소이다.", isCorrect: true },
          { text: "이곳 근처 어디선가 그 일이 일어났다.", isCorrect: false },
        ],
        explanation: "'the very spot'은 다른 곳이 아닌 '바로 그 지점'임을 정확하게 강조하는 표현입니다."
      },
      {
        difficulty: '중',
        question: "책의 마지막 페이지 맨 마지막 문장을 인용하고 싶을 때, '책의 맨 마지막 문장에서...'라고 시작하려면?",
        options: [
          { text: "In a sentence at the end of the book...", isCorrect: false },
          { text: "In the very last sentence of the book...", isCorrect: true },
          { text: "In a very good sentence of the book...", isCorrect: false },
        ],
        explanation: "마지막 중에서도 '맨 마지막'임을 강조하여 표현하기 위해 'the very last'를 사용하는 것이 가장 효과적입니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'very'가 '바로 그'라는 의미의 형용사로 사용된 문장은?",
        options: [
          { text: "I'm very tired today.", isCorrect: false },
          { text: "She was very happy with her gift.", isCorrect: false },
          { text: "At that very moment, the phone rang.", isCorrect: true },
        ],
        explanation: "1, 2번의 'very'는 '매우'라는 의미의 부사입니다. 3번의 'that very moment'는 '바로 그 순간에'라는 의미로, 특정 순간을 강조하는 형용사로 사용되었습니다."
      }
    ]
  },
  {
    id: 'happen-to',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '偶然',
    title: '일의 우연성을 강조해주는 happen to',
    expression: 'happen to',
    concept: "'happen to'는 '우연히 ~하다', '마침 ~하다'는 의미입니다. 어떤 일이 계획되지 않고 우연히 일어났음을 나타낼 때 사용합니다. 질문에 사용되면 '혹시'라는 뉘앙스를 더해 공손하고 부드러운 느낌을 줍니다.",
    supplement: "'Do you happen to know...'는 '혹시 ~을 아시나요?'라는 매우 공손한 질문 표현입니다. 모를 수도 있다는 점을 배려하는 느낌을 줍니다.",
    examples: [
      "I happen to have some time right now.",
      "Do you happen to have a pen I could borrow?",
      "We happened to be at the same cafe yesterday.",
      "If you happen to see him, tell him I called."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'I happen to have an extra ticket.'의 뉘앙스는?",
        options: [
          { text: "나는 너를 위해 일부러 여분의 티켓을 준비했다.", isCorrect: false },
          { text: "마침 나에게 여분의 티켓이 하나 있다.", isCorrect: true },
          { text: "나는 항상 여분의 티켓을 가지고 다닌다.", isCorrect: false },
        ],
        explanation: "'happen to'는 계획한 것이 아니라 '우연히', '마침' 그렇게 되었다는 뉘앙스를 전달합니다."
      },
      {
        difficulty: '중',
        question: "길에서 모르는 사람에게 '혹시 지금 몇 시인지 아세요?'라고 공손하게 물어보고 싶을 때 가장 좋은 표현은?",
        options: [
          { text: "What time is it now?", isCorrect: false },
          { text: "Do you know the time?", isCorrect: false },
          { text: "Do you happen to know what time it is?", isCorrect: true },
        ],
        explanation: "'Do you happen to...?'는 상대방이 모를 수도 있다는 점을 전제하고 '혹시'라고 물어보는 공손한 표현으로, 모르는 사람에게 질문할 때 매우 유용합니다."
      },
      {
        difficulty: '상',
        question: "다음 문장 중 'happen to'가 들어가기에 가장 적절한 것은?",
        options: [
          { text: "I _______ get up at 6 a.m. every day as part of my routine.", isCorrect: false },
          { text: "I was looking for my lost keys and I _______ find them in my pocket.", isCorrect: true },
          { text: "I _______ study hard to pass the exam.", isCorrect: false },
        ],
        explanation: "잃어버린 열쇠를 찾으려고 노력하다가 '우연히' 주머니에서 발견한 상황이므로, 우연성을 나타내는 'happen to'가 가장 잘 어울립니다. 1번과 3번은 의도와 계획이 있는 행동입니다."
      }
    ]
  },
  {
    id: 'not-until',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '⏰',
    title: '‘언제가 되어서야’라고 말할 땐 not ~ until',
    expression: 'not ~ until',
    concept: "'not A until B'는 'B가 되어서야 비로소 A하다'는 의미입니다. 즉, B라는 시점 이전까지는 A라는 행동이 일어나지 않았다는 것을 강조하는 표현입니다.",
    supplement: "해석할 때 'B까지 A하지 않는다'라고 직역하면 어색할 수 있습니다. 'B가 되어서야 비로소 A한다'로 이해하는 것이 자연스럽습니다. 'I didn't realize it until you told me.' (네가 말해주고 나서야 비로소 깨달았다.)",
    examples: [
      "We won't know until we try it.",
      "The store doesn't open until 10 AM.",
      "I didn't fall asleep until after midnight.",
      "He didn't start his homework until his mom came home."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'I won't be ready until 5 PM.'의 정확한 의미는?",
        options: [
          { text: "나는 5시 이전에 준비가 될 것이다.", isCorrect: false },
          { text: "나는 5시가 되어서야 준비가 될 것이다.", isCorrect: true },
          { text: "나는 5시에 준비를 시작할 것이다.", isCorrect: false },
        ],
        explanation: "5시라는 시점 이전에는 준비가 완료되지 않고, 5시가 되어서야 비로소 준비가 완료된다는 의미입니다."
      },
      {
        difficulty: '중',
        question: "'그는 30살이 되어서야 비로소 운전을 배웠다'를 영어로 가장 잘 표현한 것은?",
        options: [
          { text: "He learned to drive before he was 30.", isCorrect: false },
          { text: "He didn't learn to drive until he was 30.", isCorrect: true },
          { text: "He learned to drive when he was 30.", isCorrect: false },
        ],
        explanation: "30세 이전에는 운전을 배우지 않았고, 30세가 되어서야 배웠다는 점을 강조하는 'not...until' 구문이 가장 적절합니다. 'when'도 가능하지만 강조의 느낌이 약합니다."
      },
      {
        difficulty: '상',
        question: "다음 문장과 의미가 같은 것은? 'The results will not be announced until Friday.'",
        options: [
          { text: "The results will be announced before Friday.", isCorrect: false },
          { text: "The results will be announced on Friday at the earliest.", isCorrect: true },
          { text: "The results were already announced on Friday.", isCorrect: false },
        ],
        explanation: "금요일이 되어서야 비로소 결과가 발표된다는 것은, 가장 빨라야 금요일에 발표된다는 의미와 같습니다. 그 전에는 발표되지 않습니다."
      }
    ]
  },
  {
    id: 'be-about-to',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '🎬',
    title: '‘막~하려고’의 뉘앙스를 가진 be about to',
    expression: 'be about to',
    concept: "'be about to + 동사'는 '막 ~하려던 참이다'라는 의미로, 아주 가까운 미래에 어떤 행동이 일어날 것임을 나타냅니다. 'just'를 넣어 'be just about to'라고 하면 임박했음이 더욱 강조됩니다.",
    supplement: "과거형 'was/were about to'는 '~하려던 참이었다 (그런데 못했다)'는 뉘앙스로 자주 쓰입니다. 'I was about to call you when you called me.' (네가 전화했을 때 막 너에게 전화하려던 참이었어.)",
    examples: [
      "I was about to leave.",
      "The movie is about to start.",
      "Hurry up! The train is about to depart.",
      "I was just about to ask you the same thing."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'Shh, the baby is about to fall asleep.'의 의미는?",
        options: [
          { text: "아기가 방금 잠들었다.", isCorrect: false },
          { text: "아기가 곧 잠들려고 한다.", isCorrect: true },
          { text: "아기가 한참 전에 잠들었다.", isCorrect: false },
        ],
        explanation: "'is about to fall asleep'은 '막 잠들려던 참이다'라는 뜻으로, 잠들기 직전의 임박한 상황을 나타냅니다."
      },
      {
        difficulty: '중',
        question: "친구가 외출하냐고 물었을 때, '응, 막 나가려던 참이었어'라고 대답하려면?",
        options: [
          { text: "Yes, I will go out soon.", isCorrect: false },
          { text: "Yes, I was just about to head out.", isCorrect: true },
          { text: "Yes, I already left.", isCorrect: false },
        ],
        explanation: "전화를 받은 바로 그 시점에 '막' 문을 나서려던 참이었다는 임박한 뉘앙스를 가장 잘 살리는 표현은 'was just about to' 입니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'be about to'의 쓰임이 가장 어색한 문장은?",
        options: [
          { text: "I am about to finish this book; I only have one page left.", isCorrect: false },
          { text: "I am about to go on a vacation to Europe next year.", isCorrect: true },
          { text: "Don't turn off the TV, the game is about to end!", isCorrect: false },
        ],
        explanation: "'be about to'는 아주 가까운 미래, 즉각적인 행동을 나타냅니다. '내년'은 아주 가까운 미래가 아니므로 'I'm planning to go'나 'I'm going to go'가 더 적절합니다."
      }
    ]
  },
  {
    id: 'have-him-pick-up',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '🗣️',
    title: '과정보다 결과에 초점을 둔 사역동사 have',
    expression: 'have + 사람 + 동사원형',
    concept: "사역동사 'have'는 '~가 ~하게 시키다/만들다'는 의미입니다. 'make'가 강제성의 뉘앙스가 강하고, 'let'이 허락의 뉘앙스가 강한 반면, 'have'는 강제성 없이 당연히 해야 할 일이나 서비스를 요청하여 그 결과물을 얻는 데 초점을 맞춥니다.",
    supplement: "주로 돈을 지불하고 서비스를 받을 때(미용실, 수리 등)나, 직장 상사가 부하 직원에게 일을 맡길 때 자연스럽게 사용됩니다. 'I had my car repaired.' (내 차를 수리 맡겼다 - 결과 중심)",
    examples: [
      "I'll have him pick some up.",
      "I'll have my assistant call you to schedule a meeting.",
      "I need to have my hair cut.",
      "She had the plumber fix the leak."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'I'll have my secretary send you the document.'의 의미는?",
        options: [
          { text: "나는 내 비서에게 문서를 보내라고 강요할 것이다.", isCorrect: false },
          { text: "나는 내 비서에게 문서를 보내도록 요청/지시할 것이다.", isCorrect: true },
          { text: "나는 내 비서가 문서를 보내도록 허락할 것이다.", isCorrect: false },
        ],
        explanation: "상사와 비서의 관계에서 당연한 업무 지시를 통해 '문서를 보내는 결과'를 얻겠다는 뉘앙스이므로 'have'가 자연스럽습니다."
      },
      {
        difficulty: '중',
        question: "컴퓨터가 고장나서 '수리 기사님을 불러서 고치게 해야겠다'고 말하고 싶을 때 가장 자연스러운 표현은?",
        options: [
          { text: "I will make a technician fix my computer.", isCorrect: false },
          { text: "I need to have a technician fix my computer.", isCorrect: true },
          { text: "I will let a technician fix my computer.", isCorrect: false },
        ],
        explanation: "돈을 지불하고 수리 서비스를 요청하여 '컴퓨터를 고치는 결과'를 얻는 상황이므로 'have'를 사용하는 것이 가장 자연스럽습니다. 'make'는 너무 강압적이고, 'let'은 허락하는 느낌이라 어색합니다."
      },
      {
        difficulty: '상',
        question: "다음 빈칸에 들어갈 말이 나머지 셋과 다른 하나는?",
        options: [
          { text: "The boss had his team ___ a new report.", isCorrect: false },
          { text: "I had the delivery guy ___ the package at the door.", isCorrect: false },
          { text: "My parents made me ___ my room before going out.", isCorrect: true },
          { text: "I'll have her ___ you back later.", isCorrect: false },
        ],
        explanation: "사역동사 'have'와 'make'는 모두 목적격 보어로 동사원형을 취합니다. 하지만 1, 2, 4번은 업무 지시나 서비스 요청의 뉘앙스로 'have'가 자연스러운 반면, 3번은 부모님이 자녀에게 청소를 시키는 강제성의 뉘앙스가 있으므로 'make'가 더 어울립니다. 여기서는 동사 형태가 아니라 의미상 차이를 묻는 문제입니다. 하지만 문법적으로는 모두 동사원형이 들어가야 합니다. 질문을 다시 살펴보면, 문법적으로는 모두 동사원형이 들어가지만, 3번은 'make'가 쓰였으므로 'clean'이 들어가고 나머지는 'have'가 쓰였습니다."
      }
    ]
  },
  {
    id: 'might-as-well',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '🤷‍♂️',
    title: '‘이왕이면’을 표현해주는 might as well',
    expression: 'might as well',
    concept: "'might as well + 동사원형'은 '이왕 ~하는 김에 ~하는 게 낫겠다'는 의미입니다. 최선의 선택은 아니지만, 다른 대안이 없거나 현재 상황에서 그게 그나마 합리적인 선택일 때 사용합니다. 약간의 체념이나 마지못해 하는 뉘앙스가 있을 수 있습니다.",
    supplement: "'If A, you might as well B' (이왕 A할 거면, B하는 게 낫지) 형태로 자주 쓰입니다. 'If no one else is coming, we might as well start.' (어차피 아무도 안 올 거면, 그냥 시작하는 게 낫겠다.)",
    examples: [
      "If you're going to do it, you might as well do it right.",
      "We're already late, so we might as well take our time.",
      "Since you're here, you might as well make yourself useful.",
      "I've got nothing else to do, so I might as well help you."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'We might as well walk.' 이 말을 하는 상황으로 가장 적절한 것은?",
        options: [
          { text: "걷는 것이 가장 빠르고 좋은 방법일 때", isCorrect: false },
          { text: "버스를 놓쳤고 다음 버스는 한참 뒤에 올 때", isCorrect: true },
          { text: "걷는 것을 정말 싫어할 때", isCorrect: false },
        ],
        explanation: "다른 좋은 대안이 없는 상황(버스를 놓침)에서 '어쩔 수 없이' 또는 '이왕 이렇게 된 거' 걷는 게 낫겠다는 체념적인 뉘앙스를 담고 있습니다."
      },
      {
        difficulty: '중',
        question: "어차피 비도 오는데, '이왕 이렇게 된 거 집에서 영화나 보자'라고 제안하고 싶을 때.",
        options: [
          { text: "We must watch a movie at home.", isCorrect: false },
          { text: "Since it's raining anyway, we might as well watch a movie at home.", isCorrect: true },
          { text: "We love watching movies at home when it rains.", isCorrect: false },
        ],
        explanation: "비가 와서 다른 계획이 무산된 상황에서, '이왕 이렇게 된 김에' 영화를 보는 것이 차선책이라는 뉘앙스를 'might as well'이 잘 표현해 줍니다."
      },
      {
        difficulty: '상',
        question: "다음 문장과 뉘앙스가 가장 비슷한 것은? 'The concert was terrible. We might as well have stayed home.'",
        options: [
          { text: "We should have stayed home because it would have been better.", isCorrect: true },
          { text: "Staying home was the best option from the beginning.", isCorrect: false },
          { text: "We enjoyed staying home more than the concert.", isCorrect: false },
        ],
        explanation: "'might as well have + p.p.'는 '~하는 게 더 나았을 텐데'라는 과거에 대한 후회를 나타냅니다. 콘서트가 너무 별로여서 '차라리 집에 있었던 게 더 나았겠다'는 의미입니다."
      }
    ]
  },
  {
    id: 'would',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '💡',
    title: '가볍게 조언할 때 쓰는 would',
    expression: 'I would ~',
    concept: "'I would + 동사원형'은 '나라면 ~하겠다'는 의미로, 자신의 의견이나 조언을 부드럽고 간접적으로 전달할 때 사용합니다. 'You should' 보다 덜 직설적이고 공손한 느낌을 줍니다.",
    supplement: "주로 'If I were you, I would...' (내가 너라면, ~하겠어) 라는 가정법 문장에서 비롯된 표현입니다. 'If I were you'를 생략하고 'I would...'만으로도 조언의 뉘앙스를 전달할 수 있습니다.",
    examples: [
      "I would ask them first just in case.",
      "A: Which one should I choose? B: I would go with the blue one.",
      "I wouldn't worry about it too much if I were you.",
      "I would probably wait until tomorrow."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "친구가 고민을 털어놓을 때 'I would talk to her directly.'라고 말했다면, 어떤 의도일까요?",
        options: [
          { text: "너는 반드시 그녀와 직접 이야기해야 해. (강한 충고)", isCorrect: false },
          { text: "나라면 그녀와 직접 이야기할 것 같아. (부드러운 조언)", isCorrect: true },
          { text: "내가 그녀와 직접 이야기할게. (행동 약속)", isCorrect: false },
        ],
        explanation: "'I would'는 '내가 만약 너의 입장이라면'이라는 가정 하에 자신의 의견을 제시하는 부드러운 조언의 표현입니다."
      },
      {
        difficulty: '중',
        question: "동료가 상사에게 보고하는 것을 망설이고 있을 때, '저라면 그냥 솔직하게 말씀드릴 것 같아요.' 라고 조언하고 싶다면?",
        options: [
          { text: "You must be honest with the boss.", isCorrect: false },
          { text: "I would just be honest with the boss.", isCorrect: true },
          { text: "I am honest with the boss.", isCorrect: false },
        ],
        explanation: "상대방에게 직접적인 명령이나 충고('must', 'should') 대신, '나라면 이렇게 하겠다'는 형태로 자신의 의견을 부드럽게 제시하는 'I would'가 가장 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 조언 중 가장 강압적인 느낌을 주는 표현은?",
        options: [
          { text: "I would suggest taking a short break.", isCorrect: false },
          { text: "You should really reconsider your decision.", isCorrect: true },
          { text: "Maybe you could try a different approach.", isCorrect: false },
        ],
        explanation: "'should'는 '~해야 한다'는 의무와 당위성을 나타내므로, 'I would'나 'Maybe you could'에 비해 훨씬 직접적이고 강한 충고의 느낌을 줍니다."
      }
    ]
  },
  {
    id: 'ive-been-meaning-to',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '💬',
    title: '‘하려고 한 일’에 대해서 쓰는 I’ve been meaning to ~',
    expression: 'I’ve been meaning to ~',
    concept: "'I've been meaning to + 동사원형'은 '계속 ~하려고 생각은 하고 있었어'라는 의미입니다. 과거부터 지금까지 계속할 의도는 있었지만, 여러 이유로 아직 실행에 옮기지 못한 일에 대해 말할 때 사용합니다.",
    supplement: "주로 잊고 있었거나 미뤄왔던 일에 대해 이야기하며, 미안함이나 아쉬움의 뉘앙스를 담는 경우가 많습니다.",
    examples: [
      "I've been meaning to call you.",
      "I've been meaning to ask you about your trip.",
      "You know, I've been meaning to clean the garage for months.",
      "Sorry I didn't return your book. I've been meaning to give it back to you."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'I've been meaning to read this book.'의 의미는?",
        options: [
          { text: "나는 이 책을 이미 다 읽었다.", isCorrect: false },
          { text: "예전부터 이 책을 읽으려고 생각은 했는데 아직 못 읽었다.", isCorrect: true },
          { text: "나는 이 책을 읽을 계획이 전혀 없다.", isCorrect: false },
        ],
        explanation: "읽으려는 '의도'는 과거부터 계속 있었지만, 아직 실행하지 못했다는 뉘앙스를 담고 있습니다."
      },
      {
        difficulty: '중',
        question: "오랫동안 연락 못한 친구와 우연히 마주쳤을 때, '마침 너한테 전화하려고 했는데!'라고 말하고 싶다면?",
        options: [
          { text: "I will call you.", isCorrect: false },
          { text: "I've been meaning to call you!", isCorrect: true },
          { text: "I called you yesterday.", isCorrect: false },
        ],
        explanation: "연락해야겠다고 계속 생각만 하고 실천을 못했다는 미안함과 반가움을 동시에 표현하기에 'I've been meaning to call you'가 가장 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'I've been meaning to'를 사용하기에 가장 적절한 상황은?",
        options: [
          { text: "매일 아침 꾸준히 하고 있는 운동에 대해 말할 때", isCorrect: false },
          { text: "몇 주째 미루고 있는 옷장 정리에 대해 말할 때", isCorrect: true },
          { text: "방금 막 끝낸 숙제에 대해 말할 때", isCorrect: false },
        ],
        explanation: "이 표현은 하려는 의도는 있었지만 계속 미뤄 온, 아직 실행하지 못한 일에 대해 사용하는 것이 핵심입니다. 따라서 몇 주째 미루고 있는 옷장 정리가 가장 적절한 예시입니다."
      }
    ]
  },
  {
    id: 'get-caught-up-in',
    chapter: 'CHAPTER 4. 뉘앙스가 살아나는 한끗 표현',
    emoji: '🤯',
    title: '생각이나 상황에 갇혀 있을 때 쓰는 be/get caught up in',
    expression: 'be/get caught up in',
    concept: "'be/get caught up in'은 어떤 일이나 감정에 '휘말리다', '사로잡히다', '몰두하다'는 의미입니다. 너무 깊이 관여하거나 몰두한 나머지 다른 중요한 것을 보지 못하거나 헤어나오지 못하는 부정적인 뉘앙스로 자주 사용됩니다.",
    supplement: "'Don't get caught up in the details.' (너무 세부적인 것에 얽매이지 마세요.) 처럼 조언의 형태로도 많이 쓰입니다.",
    examples: [
      "Don't get caught up in the method.",
      "I got caught up in traffic on my way here.",
      "He got caught up in the excitement of the moment and made a foolish promise.",
      "It's easy to get caught up in other people's drama."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'She got caught up in a scandal.'의 의미는?",
        options: [
          { text: "그녀는 스캔들을 즐겼다.", isCorrect: false },
          { text: "그녀는 스캔들에 휘말렸다.", isCorrect: true },
          { text: "그녀는 스캔들을 일으켰다.", isCorrect: false },
        ],
        explanation: "자신의 의지와 상관없이 원치 않는 상황에 깊이 관여하게 되었다는 의미를 전달합니다."
      },
      {
        difficulty: '중',
        question: "친구와 논쟁을 하다가 너무 감정적으로 변해버린 상황. '미안, 우리가 너무 흥분해서 언쟁에 휘말렸네.'",
        options: [
          { text: "Sorry, we were just talking.", isCorrect: false },
          { text: "Sorry, I think we got a little caught up in the argument.", isCorrect: true },
          { text: "Sorry, I won the argument.", isCorrect: false },
        ],
        explanation: "감정에 휩쓸려 논쟁에 너무 몰두했다는 뉘앙스를 표현하기에 'got caught up in the argument'가 매우 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'get caught up in'의 뉘앙스가 긍정적인 의미로 사용된 문장은?",
        options: [
          { text: "Don't get caught up in feelings of guilt.", isCorrect: false },
          { text: "I was so caught up in the book that I lost track of time.", isCorrect: true },
          { text: "He got caught up in a lie and couldn't get out.", isCorrect: false },
        ],
        explanation: "일반적으로 부정적인 뉘앙스가 강하지만, 이 경우처럼 책이나 영화, 음악 등에 '완전히 몰입해서' 시간 가는 줄 몰랐다고 할 때는 긍정적인 의미로 사용될 수 있습니다."
      }
    ]
  },

  // CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현
  {
    id: 'or-better-yet',
    chapter: 'CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현',
    emoji: '💡+',
    title: '앞서 한 말보다 더 좋은 제안을 할 때 or better yet',
    expression: 'or better yet',
    concept: "'or better yet'은 '아니, 더 좋은 생각은'이라는 의미로, 방금 자신이 한 제안보다 더 나은 아이디어가 떠올랐을 때 사용합니다. 앞선 제안을 스스로 수정하며 대화를 발전시킬 때 유용합니다.",
    supplement: "문장 중간에 삽입되어 자연스럽게 아이디어를 전환하는 역할을 합니다.",
    examples: [
      "Let's take a break. Or better yet, let's get some coffee.",
      "We could have dinner at my place, or better yet, we could try that new Italian restaurant.",
      "Give me a call tomorrow. Or better yet, just text me when you're free.",
      "Let's meet at 7. Or better yet, let's make it 6:30 so we have more time."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'Let's watch a movie. Or better yet, let's go see a play.' 이 문장에서 제안하는 사람이 더 하고 싶어하는 것은?",
        options: [
          { text: "영화 보기", isCorrect: false },
          { text: "연극 보기", isCorrect: true },
          { text: "둘 다 하기 싫다", isCorrect: false },
        ],
        explanation: "'or better yet'은 이전에 한 말보다 더 좋은 생각이라고 강조하는 표현이므로, '연극 보기'를 더 선호하는 제안입니다."
      },
      {
        difficulty: '중',
        question: "친구와 공부 계획을 짜다가 '우리 도서관에서 만날까? 아니, 더 좋은 생각은, 우리 집에서 같이 공부하는 거야. 간식도 있거든.'",
        options: [
          { text: "Let's meet at the library, or better yet, let's study at my place.", isCorrect: true },
          { text: "Let's meet at the library, but I want to study at my place.", isCorrect: false },
          { text: "Let's not meet at the library and study at my place.", isCorrect: false },
        ],
        explanation: "도서관이라는 첫 제안보다 자기 집이 더 낫다는 '더 좋은 제안'을 하는 상황이므로 'or better yet'이 대화의 흐름을 가장 자연스럽게 만듭니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'or better yet'의 쓰임이 가장 어색한 것은?",
        options: [
          { text: "You should apologize. Or better yet, you should never talk to her again.", isCorrect: true },
          { text: "Let's order pizza. Or better yet, let's make our own!", isCorrect: false },
          { text: "We can postpone the meeting. Or better yet, we can just cancel it.", isCorrect: false },
        ],
        explanation: "사과하는 것과 다시는 말하지 않는 것은 '더 나은' 대안의 관계라기보다는 완전히 상반되는 극단적인 선택입니다. 'or better yet'은 기존 제안을 개선하는 방향으로 사용될 때 자연스럽습니다."
      }
    ]
  },
  {
    id: 'i-hate-to-say-it',
    chapter: 'CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현',
    emoji: '😥',
    title: '아쉽거나 불편한 소식을 전할 때 I hate to say it',
    expression: 'I hate to say it, but ~',
    concept: "'I hate to say it, but ~'은 '이런 말 하긴 싫지만', '유감이지만'이라는 의미입니다. 상대방이 실망하거나 기분 나빠할 수 있는 부정적인 사실이나 의견을 말하기 전에, 자신도 말하기 불편하고 미안한 마음이 있음을 미리 표현하는 완충 장치 역할을 합니다.",
    supplement: "'I'm sorry to say this, but ~' 와 비슷한 뉘앙스입니다. 상대방을 비난하기보다는 어쩔 수 없는 사실을 전달하는 느낌이 강합니다.",
    examples: [
      "I hate to say it, but I have to leave.",
      "I hate to say it, but this plan is not going to work.",
      "I hate to say it, but I told you so.",
      "I hate to say it, but I don't think he's the right person for the job."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "친구가 열심히 준비한 발표에 대해 'I hate to say it, but there are a few mistakes.' 라고 말했다면, 그 의도는?",
        options: [
          { text: "실수를 지적하게 되어 기쁘다.", isCorrect: false },
          { text: "이런 말을 꺼내서 미안하지만, 실수들이 좀 있다.", isCorrect: true },
          { text: "발표가 완전히 엉망이다.", isCorrect: false },
        ],
        explanation: "부정적인 피드백을 주기 전에 '이런 말 하긴 싫지만'이라고 덧붙임으로써, 비난의 의도가 아니라 어쩔 수 없이 사실을 전달하는 것임을 표현하고 있습니다."
      },
      {
        difficulty: '중',
        question: "모두가 기대하고 있는 파티를 취소해야 한다는 소식을 전해야 할 때. '________, we have to cancel the party.'",
        options: [
          { text: "I'm happy to say", isCorrect: false },
          { text: "I hate to say it, but", isCorrect: true },
          { text: "Just so you know", isCorrect: false },
        ],
        explanation: "모두가 실망할 만한 아쉽고 불편한 소식을 전하는 상황이므로, 말하는 사람의 유감스러운 마음을 표현하는 'I hate to say it, but'이 가장 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'I hate to say it, but ~'을 사용하기에 가장 적절하지 않은 상황은?",
        options: [
          { text: "친구가 새로 산 옷이 정말 안 어울린다고 말해줘야 할 때", isCorrect: false },
          { text: "팀의 프로젝트가 실패할 것 같다는 의견을 제시해야 할 때", isCorrect: false },
          { text: "복권에 당첨되었다는 기쁜 소식을 친구에게 전할 때", isCorrect: true },
        ],
        explanation: "이 표현은 부정적이거나 아쉬운 소식을 전할 때 사용하는 완충어구입니다. 복권 당첨과 같은 기쁜 소식을 전하는 데는 전혀 어울리지 않습니다."
      }
    ]
  },
  {
    id: 'i-know-its-a-lot-to-ask',
    chapter: 'CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현',
    emoji: '🙏',
    title: '조심스럽게 부탁을 할 때 I know it’s a lot to ask',
    expression: "I know it's a lot to ask, but ~",
    concept: "'I know it's a lot to ask, but ~'은 '무리한 부탁인 건 알지만'이라는 의미입니다. 상대방에게 부담이 될 수 있는 큰 부탁을 하기 전에, 그 어려움을 이해하고 있다는 점을 미리 표현함으로써 미안함과 조심스러움을 나타내는 공손한 표현입니다.",
    supplement: "부탁을 거절해도 괜찮다는 뉘앙스를 간접적으로 전달하여, 상대방의 부담을 덜어주는 효과가 있습니다.",
    examples: [
      "I know it's a lot to ask, but could you borrow your car?",
      "I know it's a lot to ask, but could you help me move this weekend?",
      "I know it's a lot to ask, but can you cover my shift tomorrow?",
      "This is a lot to ask, but I really need your help."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "이 표현은 어떤 종류의 부탁을 할 때 사용될까요?",
        options: [
          { text: "아주 사소하고 쉬운 부탁", isCorrect: false },
          { text: "상대에게 부담이 될 수 있는 큰 부탁", isCorrect: true },
          { text: "당연히 들어줘야 하는 부탁", isCorrect: false },
        ],
        explanation: "'a lot to ask'라는 표현 자체가 '부탁하기에 많은 것', 즉 무리한 부탁임을 의미합니다."
      },
      {
        difficulty: '중',
        question: "친구가 갑자기 오늘 밤 재워달라고 부탁해야 하는 상황. '________, can I sleep over at your place tonight?'",
        options: [
          { text: "Just so you know", isCorrect: false },
          { text: "I know it's a lot to ask, but", isCorrect: true },
          { text: "At the end of the day", isCorrect: false },
        ],
        explanation: "갑작스럽게 숙박을 부탁하는 것은 친구에게 큰 부담이 될 수 있으므로, '무리한 부탁인 건 알지만'이라고 먼저 말하며 조심스럽게 접근하는 것이 좋습니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'I know it's a lot to ask, but...' 뒤에 이어질 말로 가장 어색한 것은?",
        options: [
          { text: "could you lend me a million dollars?", isCorrect: false },
          { text: "could you pass me the salt?", isCorrect: true },
          { text: "could you look after my dog for a week?", isCorrect: false },
        ],
        explanation: "소금을 건네 달라는 것은 매우 사소한 부탁이므로, '무리한 부탁인 건 알지만'이라고 시작하는 것은 과장되고 어색하게 들립니다. 이 표현은 정말로 부담스러운 부탁에만 사용해야 합니다."
      }
    ]
  },
  {
    id: 'cant-help-it',
    chapter: 'CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현',
    emoji: '🤷‍♀️',
    title: '생각이나 행동이 통제되지 않을 때 can’t help',
    expression: "can't help it / can't help V-ing",
    concept: "'can't help it'은 '어쩔 수 없어'라는 의미로, 스스로의 감정이나 행동을 통제할 수 없을 때 사용합니다. 'can't help + 동명사(V-ing)'는 '나도 모르게 ~하게 된다', '~하지 않을 수 없다'는 의미로, 특정 행동을 억제할 수 없을 때 쓰입니다.",
    supplement: "자신의 행동에 대한 변명이나 이유를 설명할 때 자주 사용됩니다. 'I know I shouldn't laugh, but I can't help it.' (웃으면 안 되는 거 아는데, 나도 모르게 웃음이 나와.)",
    examples: [
      "I know I have to stop, but I can't help it.",
      "I can't help thinking about what happened.",
      "She can't help biting her nails when she's nervous.",
      "He's just naturally pessimistic. He can't help it."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'I can't help falling in love with you.'의 의미는?",
        options: [
          { text: "나는 너와 사랑에 빠지는 것을 도울 수 없다.", isCorrect: false },
          { text: "나는 너와 사랑에 빠지지 않을 수 없다 (나도 모르게 빠져버렸다).", isCorrect: true },
          { text: "나는 너와 사랑에 빠지고 싶지 않다.", isCorrect: false },
        ],
        explanation: "'can't help V-ing'는 자신의 의지와 상관없이 어떤 행동을 하게 된다는 의미이므로, 사랑에 빠지는 감정을 통제할 수 없다는 뜻입니다."
      },
      {
        difficulty: '중',
        question: "슬픈 영화를 보고 눈물이 나는 것을 멈출 수 없을 때. 'It's such a sad movie. I _______ crying.'",
        options: [
          { text: "can't help", isCorrect: true },
          { text: "don't want to", isCorrect: false },
          { text: "should be", isCorrect: false },
        ],
        explanation: "울고 싶지 않아도 저절로 눈물이 나는, 통제할 수 없는 상황을 묘사하므로 'can't help crying'이 가장 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'can't help'의 용법이 잘못된 문장은?",
        options: [
          { text: "I can't help but wonder what he's doing now.", isCorrect: false },
          { text: "Every time I see a puppy, I can't help smiling.", isCorrect: false },
          { text: "I can't help to worry about the exam.", isCorrect: true },
        ],
        explanation: "'can't help' 다음에는 동명사(V-ing)가 와야 합니다. 따라서 'to worry'가 아니라 'worrying'이 되어야 합니다. 참고로 'can't help but + 동사원형'은 같은 의미의 다른 표현입니다."
      }
    ]
  },
  {
    id: 'not-that-i-know-of',
    chapter: 'CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현',
    emoji: '🤔',
    title: '내가 아는 한 아니라고 말할 때 not that I know of',
    expression: 'not that I know of',
    concept: "'Not that I know of'는 '제가 알기로는 없어요/아니에요'라는 의미입니다. 100% 확신할 수는 없지만, 현재 자신이 가진 정보에 따르면 그렇다는 뉘앙스를 전달합니다. 'No'라고 잘라 말하는 것보다 부드럽고 신중한 느낌을 줍니다.",
    supplement: "주로 Yes/No 질문에 대한 대답으로 단독으로 사용됩니다. 'As far as I know' (내가 아는 바로는)와 비슷한 의미지만, 부정적인 답변에 특화된 표현입니다.",
    examples: [
      "A: Is there a meeting today? B: Not that I know of.",
      "A: Are the tickets sold out yet? B: Not that I know of.",
      "A: Has he ever been to Japan? B: Not that I know of, but I could be wrong.",
      "There are no problems, not that I know of."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "친구가 '오늘 숙제 있어?'라고 물었을 때, '내가 알기론 없어'라고 대답하려면?",
        options: [
          { text: "No homework.", isCorrect: false },
          { text: "Not that I know of.", isCorrect: true },
          { text: "I don't know.", isCorrect: false },
        ],
        explanation: "확실하진 않지만 내가 아는 정보에 따르면 아니라는 신중한 부정의 답변으로 'Not that I know of'가 가장 좋습니다."
      },
      {
        difficulty: '중',
        question: "이 표현이 담고 있는 뉘앙스로 가장 적절한 것은?",
        options: [
          { text: "100% 확실하게 아니라고 단언하는 것", isCorrect: false },
          { text: "내가 아는 정보 내에서는 아니지만, 내가 모르는 사실이 있을 수도 있다는 여지를 남기는 것", isCorrect: true },
          { text: "질문에 대해 전혀 아는 바가 없다는 것", isCorrect: false },
        ],
        explanation: "이 표현의 핵심은 'that I know of(내가 아는 바로는)'라는 단서를 붙여, 자신의 대답이 완벽한 사실이 아닐 수도 있음을 암시하는 데 있습니다."
      },
      {
        difficulty: '상',
        question: "다음 질문 중 'Not that I know of'로 대답하기에 가장 어색한 것은?",
        options: [
          { text: "Are you hungry?", isCorrect: true },
          { text: "Is our flight delayed?", isCorrect: false },
          { text: "Did the manager change the deadline?", isCorrect: false },
        ],
        explanation: "자신이 배고픈지 아닌지는 자신이 가장 잘 아는 주관적인 사실이므로, '내가 알기로는'이라는 단서를 붙이는 것이 어색합니다. 그냥 'No'나 'Yes'로 답해야 합니다. 비행기 연착이나 마감일 변경은 내가 모를 수도 있는 외부 정보이므로 사용 가능합니다."
      }
    ]
  },
  {
    id: 'have-second-thoughts',
    chapter: 'CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현',
    emoji: '🤔',
    title: '이미 내린 결정에 대해 의심이 들 때 have second thoughts',
    expression: 'have second thoughts',
    concept: "'have second thoughts'는 '다시 생각하게 되다', '결정을 재고하다'는 의미입니다. 이미 내린 결정이나 계획에 대해 의심이 들거나 마음이 바뀌기 시작할 때 사용합니다.",
    supplement: "주로 중요한 결정(이사, 이직, 결혼 등)을 앞두고 확신이 흔들릴 때 자주 사용됩니다.",
    examples: [
      "I'm having second thoughts about this.",
      "She's having second thoughts about quitting her job.",
      "I was going to buy that car, but now I'm having second thoughts.",
      "Don't have second thoughts. It's a great opportunity."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'I'm having second thoughts about moving to a new city.' 이 사람의 심리 상태는?",
        options: [
          { text: "새 도시로 이사 가는 것에 대해 매우 확신에 차 있다.", isCorrect: false },
          { text: "새 도시로 이사 가기로 한 결정에 대해 의심과 걱정이 들기 시작했다.", isCorrect: true },
          { text: "새 도시로 이사 가는 것을 이미 포기했다.", isCorrect: false },
        ],
        explanation: "'having second thoughts'는 결정이 끝난 것이 아니라, 그 결정에 대해 다시 생각하며 흔들리고 있는 '과정'을 나타냅니다."
      },
      {
        difficulty: '중',
        question: "비싼 재킷을 충동적으로 구매한 후, 집에 와서 '괜히 샀나...' 하고 후회와 의심이 들기 시작할 때.",
        options: [
          { text: "I love this new jacket.", isCorrect: false },
          { text: "I'm starting to have second thoughts about this jacket.", isCorrect: true },
          { text: "I will return this jacket tomorrow.", isCorrect: false },
        ],
        explanation: "구매를 결정했지만 그 결정이 올바른지 의심이 들기 시작하는 마음 상태를 표현하기에 'have second thoughts'가 가장 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'have second thoughts'를 사용하기에 가장 적절한 상황은?",
        options: [
          { text: "어떤 식당에 갈지 처음부터 고민하고 있을 때", isCorrect: false },
          { text: "A 식당에 가기로 결정하고 예약까지 했는데, B 식당이 더 좋을 것 같다는 생각이 들기 시작할 때", isCorrect: true },
          { text: "A 식당에서 즐겁게 식사를 마쳤을 때", isCorrect: false },
        ],
        explanation: "이 표현의 핵심은 '이미 내린 결정'에 대해 '나중에' 의심이 드는 것입니다. 따라서 이미 A 식당으로 결정한 후에 마음이 흔들리는 2번 상황이 가장 적절합니다."
      }
    ]
  },
  {
    id: 'just-say-the-word',
    chapter: 'CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현',
    emoji: '🙋‍♂️',
    title: '상대의 부탁이 뭐든 들어주고 싶을 때 just say the word',
    expression: 'just say the word',
    concept: "'Just say the word'는 '말만 해'라는 의미입니다. 상대방이 도움이 필요할 때, 언제든지 무엇이든 도와줄 준비가 되어 있다는 강력하고 든든한 지지의사를 표현하는 말입니다.",
    supplement: "주로 'If you need anything, just say the word.' (뭐든 필요한 거 있으면, 말만 해.) 와 같이 조건문과 함께 쓰입니다.",
    examples: [
      "If you need me, just say the word.",
      "We're ready to start as soon as you say the word.",
      "If you want me to leave, just say the word.",
      "Just say the word, and I'll be there."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "친구가 'Just say the word'라고 말했다면, 그 친구의 태도는?",
        options: [
          { text: "나를 귀찮아하고 있다.", isCorrect: false },
          { text: "나를 적극적으로 도와줄 의지가 있다.", isCorrect: true },
          { text: "내 말을 듣고 싶어하지 않는다.", isCorrect: false },
        ],
        explanation: "'말만 하면' 바로 행동에 옮기겠다는 의미이므로, 매우 적극적이고 긍정적인 도움의 의사를 나타냅니다."
      },
      {
        difficulty: '중',
        question: "힘든 시기를 겪고 있는 친구를 위로하며 '내가 필요하면 언제든 말만 해, 바로 달려갈게' 라고 말하고 싶을 때.",
        options: [
          { text: "Tell me if you need my help.", isCorrect: false },
          { text: "If you need me, just say the word. I'll be there in a flash.", isCorrect: true },
          { text: "Let me know what you need.", isCorrect: false },
        ],
        explanation: "언제든, 무엇이든 도와주겠다는 든든한 마음을 가장 효과적으로 전달하는 표현이 'just say the word'입니다. 다른 표현들도 가능하지만, 이 표현이 가장 강력한 지지를 나타냅니다."
      },
      {
        difficulty: '상',
        question: "다음 대화의 빈칸에 들어갈 말로 가장 적절한 것은? A: 'This is too heavy for me to carry alone.' B: '_________. I'll help you.'",
        options: [
          { text: "Just say the word", isCorrect: true },
          { text: "That's a lot to ask", isCorrect: false },
          { text: "I hate to say it", isCorrect: false },
        ],
        explanation: "A가 도움이 필요하다는 말을 하자마자, B가 '말만 하지 그랬어, 도와줄게' 라는 느낌으로 즉각적인 도움의 의사를 표현하는 상황입니다. 'Just say the word'가 이런 상황에 잘 어울립니다."
      }
    ]
  },
  {
    id: 'just-so-you-know',
    chapter: 'CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현',
    emoji: ' FYI',
    title: '참고하라는 의미로 부연 설명 할 때 just so you know',
    expression: 'just so you know',
    concept: "'Just so you know'는 '참고로 알아둬', '혹시나 해서 말인데'라는 의미입니다. 상대방이 모르고 있을 만한 정보를 미리 알려주어 오해를 방지하거나, 참고하게 할 목적으로 사용합니다. 때로는 생색을 내거나, 가벼운 경고의 뉘앙스로 쓰이기도 합니다.",
    supplement: "문장의 앞이나 뒤에 붙어서 사용됩니다. FYI (For Your Information)와 비슷한 용도로 쓰입니다.",
    examples: [
      "Just so you know, that's not mine.",
      "I'm leaving early today, just so you know.",
      "Just so you know, the boss is in a very bad mood this morning.",
      "I already finished my part of the project, just so you know."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'Just so you know, the store closes at 8.' 이 말을 하는 의도는?",
        options: [
          { text: "가게가 8시에 닫는다고 불평하는 것", isCorrect: false },
          { text: "상대방이 헛걸음하지 않도록 미리 정보를 알려주는 것", isCorrect: true },
          { text: "가게가 8시에 닫는지 물어보는 것", isCorrect: false },
        ],
        explanation: "상대방에게 필요한 정보를 '참고로' 알려주는 친절한 의도를 담고 있습니다."
      },
      {
        difficulty: '중',
        question: "회의에 늦을 것 같아 팀장에게 미리 문자를 보낼 때. '팀장님, 참고로 저 10분 정도 늦을 것 같습니다.'",
        options: [
          { text: "I will be 10 minutes late.", isCorrect: false },
          { text: "Just so you know, I'm going to be about 10 minutes late.", isCorrect: true },
          { text: "I hate to say it, but I'm late.", isCorrect: false },
        ],
        explanation: "상황을 미리 알려주어 팀장이 참고하고 대비할 수 있도록 하는 것이므로 'Just so you know'가 가장 적절한 표현입니다."
      },
      {
        difficulty: '상',
        question: "다음 문장 중 가장 '생색내는' 뉘앙스가 강한 것은?",
        options: [
          { text: "Just so you know, there's a typo on page 5.", isCorrect: false },
          { text: "Just so you know, I stayed up all night to finish this for you.", isCorrect: true },
          { text: "The meeting has been moved to 3 PM, just so you know.", isCorrect: false },
        ],
        explanation: "2번 문장은 '너를 위해 밤새 일했다는 걸 알아둬'라는 의미로, 자신의 수고를 상대방이 알아주길 바라는 생색의 뉘앙스가 매우 강하게 느껴집니다."
      }
    ]
  },
  {
    id: 'you-know-how-it-is',
    chapter: 'CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현',
    emoji: '😉',
    title: '누구나 공감할 수 있는 것에 대해 말할 때 you know how it is',
    expression: 'you know how it is',
    concept: "'You know how it is'는 '너도 어떤지 알잖아', '다들 그렇잖아'라는 의미입니다. 굳이 자세히 설명하지 않아도 상대방이 충분히 이해하고 공감할 만한 보편적인 상황이나 감정에 대해 말하며 동의를 구할 때 사용합니다.",
    supplement: "자신의 행동에 대한 변명이나 이유를 댈 때 사용되기도 합니다. 'Sorry I'm late, the traffic was terrible. You know how it is.' (늦어서 미안, 차가 너무 막혔어. 어떤지 알잖아.)",
    examples: [
      "People never change. You know how it is.",
      "I wanted to finish it yesterday, but I was so tired after work. You know how it is.",
      "It's hard to save money when you live in a big city. You know how it is.",
      "A: Why are you eating instant noodles again? B: It's the end of the month. You know how it is."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "월요일 아침에 피곤해하는 동료에게 'Mondays are tough. You know how it is.'라고 말했다면 어떤 의미일까요?",
        options: [
          { text: "너만 월요일이 힘든 것이다.", isCorrect: false },
          { text: "월요일은 원래 다 힘든 거, 너도 알지? (공감과 위로)", isCorrect: true },
          { text: "월요일이 왜 힘든지 설명해봐라.", isCorrect: false },
        ],
        explanation: "월요일 아침이 힘든 것은 누구나 공감할 수 있는 보편적인 경험이므로, '너도 알잖아'라며 공감대를 형성하는 표현입니다."
      },
      {
        difficulty: '중',
        question: "아이 키우는 친구가 약속에 늦었을 때, '애 데리고 준비하는 게 보통 일이 아니지. 어떤지 알잖아.'라며 이해해주는 상황.",
        options: [
          { text: "You are always late.", isCorrect: false },
          { text: "It's okay. Getting kids ready is a chaos. You know how it is.", isCorrect: true },
          { text: "You should have prepared earlier.", isCorrect: false },
        ],
        explanation: "아이를 키워본 사람이면 누구나 공감할 만한 어려움에 대해 'You know how it is'라고 말하며 상대의 상황을 이해하고 있음을 표현하는 것입니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'You know how it is'를 사용하기에 가장 적절하지 않은 상황은?",
        options: [
          { text: "시험 기간에 밤새 공부해서 피곤하다고 말하며", isCorrect: false },
          { text: "명절에 친척들을 만나면 스트레스 받는다고 말하며", isCorrect: false },
          { text: "나만 겪은 아주 독특하고 기이한 경험에 대해 설명하며", isCorrect: true },
        ],
        explanation: "이 표현은 듣는 사람도 경험했거나 쉽게 상상할 수 있는 '보편적인' 상황에 사용됩니다. 아무도 공감할 수 없는 독특한 경험에는 사용할 수 없습니다."
      }
    ]
  },
  {
    id: 'at-the-end-of-the-day',
    chapter: 'CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현',
    emoji: '⚖️',
    title: '결국 남은 근본적인 것에 대해서는 at the end of the day',
    expression: 'at the end of the day',
    concept: "'At the end of the day'는 '결국 가장 중요한 것은', '본질적으로는'이라는 의미입니다. 여러 가지 복잡한 논의나 상황을 거친 후, 모든 것을 고려했을 때 최종적으로 남는 가장 근본적인 진실이나 결론을 말할 때 사용합니다.",
    supplement: "'결국에는', '궁극적으로는' 이라는 의미의 'ultimately', 'in the end'와 비슷한 뉘앙스를 가집니다.",
    examples: [
      "At the end of the day, it's just a job.",
      "We can argue all we want, but at the end of the day, it's her decision.",
      "At the end of the day, what really matters is your health.",
      "He's a bit difficult to work with, but at the end of the day, he gets the job done."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'At the end of the day, family is what's most important.' 이 문장이 강조하는 것은?",
        options: [
          { text: "하루 일과가 끝날 때 가족이 중요하다.", isCorrect: false },
          { text: "다른 무엇보다도 결국 가장 중요한 것은 가족이다.", isCorrect: true },
          { text: "가족은 때때로 중요하다.", isCorrect: false },
        ],
        explanation: "다른 여러 가치들을 다 고려해 보아도, '궁극적으로', '가장 본질적으로' 중요한 것은 가족이라는 최종 결론을 내리는 표현입니다."
      },
      {
        difficulty: '중',
        question: "팀원들과 의견 충돌이 있었지만, '_______, we all want the project to succeed.' 라는 말로 본질적인 공통 목표를 상기시키고 싶을 때.",
        options: [
          { text: "For a change", isCorrect: false },
          { text: "At the end of the day", isCorrect: true },
          { text: "For the most part", isCorrect: false },
        ],
        explanation: "의견은 서로 다를지라도 '결국 가장 중요한' 우리의 공통 목표는 프로젝트의 성공이라는 점을 강조하며 논의의 핵심으로 돌아가기에 가장 적절한 표현입니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'At the end of the day'의 의미를 가장 잘 설명한 것은?",
        options: [
          { text: "하루의 일과가 끝나는 시간, 즉 저녁을 의미한다.", isCorrect: false },
          { text: "모든 부수적인 것들을 제외하고 가장 근본적인 사실이나 결론을 말할 때 사용한다.", isCorrect: true },
          { text: "대화나 논의의 시작 부분에서 주제를 제시할 때 사용한다.", isCorrect: false },
        ],
        explanation: "이 표현은 글자 그대로 '하루의 끝'을 의미하는 것이 아니라, 모든 것을 고려한 후의 '최종 결론' 또는 '핵심'을 말하는 관용구입니다."
      }
    ]
  },
  {
    id: 'big-deal',
    chapter: 'CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현',
    emoji: '🎈',
    title: '대수로운 일, 대단한 일, 큰일을 말하는 big deal',
    expression: 'big deal',
    concept: "'big deal'은 '중요한 일', '큰일'이라는 의미입니다. 긍정문에서는 'It's a big deal.' (그거 중요한 일이야.) 처럼 쓰이고, 부정문이나 의문문에서는 'It's not a big deal.' (별일 아니야.) 처럼 쓰여 걱정하는 상대를 안심시킬 때 자주 사용됩니다.",
    supplement: "비꼬는 투로 'Big deal!'이라고 말하면 '그게 뭐 대수라고!', '잘났네 정말!' 이라는 반어적인 의미가 되므로 억양에 주의해야 합니다.",
    examples: [
      "Don't worry. It's not a big deal.",
      "Getting into that university is a really big deal.",
      "A: I forgot to bring the book. B: No problem, it's not a big deal.",
      "He's making a big deal out of nothing."
    ],
    quiz: [
      {
        difficulty: '하',
        question: "친구가 작은 실수에 대해 계속 사과할 때, '괜찮아, 별일 아니야.' 라고 말해주고 싶다면?",
        options: [
          { text: "It's a very big deal.", isCorrect: false },
          { text: "It's not a big deal.", isCorrect: true },
          { text: "What's the big deal?", isCorrect: false },
        ],
        explanation: "'It's not a big deal.'은 상대방의 걱정이나 부담을 덜어주기 위해 사용하는 매우 흔하고 유용한 표현입니다."
      },
      {
        difficulty: '중',
        question: "다음 중 'big deal'이 긍정적인 의미의 '대단한 일'로 쓰인 문장은?",
        options: [
          { text: "Don't make such a big deal about it.", isCorrect: false },
          { text: "It's a big deal for him to finally graduate.", isCorrect: true },
          { text: "So you won one game. Big deal!", isCorrect: false },
        ],
        explanation: "2번 문장은 그가 마침내 졸업하는 것이 그에게 '매우 중요하고 대단한 일'이라는 의미입니다. 1번은 과민반응 하지 말라는 뜻, 3번은 비꼬는 표현입니다."
      },
      {
        difficulty: '상',
        question: "다음 대화에서 B의 'What's the big deal?'의 의도는? A: 'I can't go to the party tonight.' B: 'What's the big deal? Just come for an hour.'",
        options: [
          { text: "파티가 얼마나 대단한지 설명해 달라는 요청", isCorrect: false },
          { text: "왜 그게 안 되는 건지, 그게 뭐 그리 큰일이냐고 따져 묻는 것", isCorrect: true },
          { text: "파티에 큰 문제가 생겼는지 물어보는 것", isCorrect: false },
        ],
        explanation: "'What's the big deal?'은 '뭐가 문제야?', '그게 뭐 그리 대수야?'라는 의미로, 상대방의 결정이나 걱정을 이해하지 못하거나 하찮게 여길 때 사용하는 표현입니다."
      }
    ]
  },
  {
    id: 'get-around-to-it',
    chapter: 'CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현',
    emoji: '🗓️',
    title: '드디어 겨를이 생겼을 때 get around to it',
    expression: 'get around to it',
    concept: "'get around to + (동)명사'는 미루고 있던 일을 할 '시간이나 짬을 내다'는 의미입니다. 하고자 하는 의지는 있었지만 바쁘거나 다른 우선순위 때문에 계속 미뤄왔던 일을 드디어 하게 되었을 때 사용합니다.",
    supplement: "주로 부정문이나 의문문에서 'I haven't gotten around to it yet.' (아직 할 짬이 안 났어.) 처럼 쓰여, 일을 아직 시작도 못했음을 나타내는 경우가 많습니다.",
    examples: [
      "I think I can get around to it today.",
      "I finally got around to cleaning my room.",
      "I've been meaning to call him, but I just haven't gotten around to it.",
      "When will you get around to fixing the fence?"
    ],
    quiz: [
      {
        difficulty: '하',
        question: "'I'll get around to it.' 이 말의 속뜻은?",
        options: [
          { text: "지금 당장 하겠다.", isCorrect: false },
          { text: "언젠가 시간 날 때 하겠다 (하지만 지금은 아니다).", isCorrect: true },
          { text: "절대 하지 않겠다.", isCorrect: false },
        ],
        explanation: "일을 하겠다는 의사는 있지만, 즉시 하겠다는 약속은 아니며, 언제가 될지는 모른다는 뉘앙스를 풍깁니다."
      },
      {
        difficulty: '중',
        question: "엄마가 '방 청소는 언제 할 거니?'라고 물었을 때, '주말에 시간 내서 하려고요.'라고 대답하고 싶다면?",
        options: [
          { text: "I already cleaned my room.", isCorrect: false },
          { text: "I'll get around to it this weekend.", isCorrect: true },
          { text: "I don't have time to clean my room.", isCorrect: false },
        ],
        explanation: "지금 당장은 아니지만, 주말에 '짬을 내서' 미뤄왔던 청소를 하겠다는 의미를 전달하기에 가장 적절합니다."
      },
      {
        difficulty: '상',
        question: "다음 중 'get around to'의 대상이 되기에 가장 어색한 것은?",
        options: [
          { text: "reading a book you bought last year", isCorrect: false },
          { text: "organizing your old photos", isCorrect: false },
          { text: "breathing", isCorrect: true },
        ],
        explanation: "'get around to'는 미뤄둘 수 있는, 중요하지만 급하지 않은 일에 사용됩니다. 숨 쉬는 것은 미룰 수 없는 생명 활동이므로 어울리지 않습니다."
      }
    ]
  },
  {
    id: 'i-was-going-to-say',
    chapter: 'CHAPTER 5. 대화의 흐름이 자연스러워지는 연결 표현',
    emoji: '🤝',
    title: '상대방 말에 맞장구칠 때 I was going to say',
    expression: 'I was going to say',
    concept: "'I was going to say'는 '나도 그 말 하려던 참이었어'라는 의미로, 상대방이 내가 하려던 말이나 생각을 정확히 했을 때 맞장구를 치며 강한 동의를 표현하는 말입니다.",
    supplement: "'That's what I was going to say!' 라고 강조하여 말하기도 합니다. 상대방과 생각이 통했다는 유대감을 표현할