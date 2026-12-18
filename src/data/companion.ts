export type Passage = { text: string; page: number; topic: string }

export const chapter = 'Leighton and Dogra, Defining mental health and mental illness (2009)'

export const passages: Passage[] = [
  { page: 3, topic: 'difference between mental health and mental illness', text: 'Mental health and mental illness can be perceived as two separate, yet related, issues.' },
  { page: 3, topic: 'definition of mental health', text: 'Rowling et al. (2002: 13) define mental health as the capacity of individuals and groups to interact with one another and the environment in ways that promote subjective wellbeing, the optimal development and use of cognitive, affective and relational abilities, the achievement of individual and collective goals consistent with justice.' },
  { page: 4, topic: 'physical health body connected', text: 'It is also important to recognize that neither physical nor mental health exist separately – mental, physical and social functioning are interdependent.' },
  { page: 4, topic: 'culture family community influence affects', text: 'The quality of a person’s mental health is influenced by idiosyncratic factors and experiences, their family relationships and circumstances and the wider community in which they live.' },
  { page: 5, topic: 'anxiety normal worry', text: 'For example, anxiety is a normal human response to the perception of danger.' },
  { page: 5, topic: 'depression stress difference normal', text: 'However, the cut-off between what is ‘normal’ stress and what is depression may not always be clear.' },
  { page: 5, topic: 'disorder definition symptoms severity', text: 'It is not just the presence of symptoms that defines a disorder but also its severity and pervasiveness as well as its impact on everyday functioning.' },
  { page: 6, topic: 'prevalence common adolescents young UK', text: 'In the UK the prevalence of mental health problems among adolescents is high. One in 20 is reported to be experiencing mental health problems at any given time.' },
  { page: 6, topic: 'services access treatment care', text: 'Less than a fifth of young people who need mental health care actually receive any services.' },
  { page: 7, topic: 'stigma definition stigma', text: 'Stigma was defined by Goffman (1970) as the position of the individual who is disqualified from full social acceptance.' },
  { page: 7, topic: 'beliefs attitudes about mental illness', text: 'There are many factors involved in the formation of individuals’ beliefs about mental illness, and their attitudes and behaviour towards those labelled as mentally ill.' },
  { page: 7, topic: 'why people stigmatize mental illness stigma', text: 'It is perceived as the outcome of a process of social labelling which singles out difference, names this difference inferiority, subsequently blames those who are different for their otherness and contributes to the creation of a spoilt identity.' },
  { page: 8, topic: 'media television attitudes', text: 'It is also thought that negative images will have a greater effect on public attitudes than positive portrayals.' },
  { page: 8, topic: 'stigma consequences effects discrimination', text: 'Stigmatization leads to individual and social discrimination against the stigmatized person.' },
  { page: 9, topic: 'causes of mental illness', text: 'The most frequently cited causes of mental illness were stress, genetics and bad childhood experiences.' },
  { page: 9, topic: 'education school interventions stigma', text: 'Providing mental health education could lead to a positive change in reported attitudes in the short term.' },
  { page: 9, topic: 'interventions stigma', text: 'However, there is evidence that stigma can be tackled.' },
]

type Lines = { match: RegExp; replies: string[] }

export const small: Lines[] = [
  { match: /^(yes|yeah|yep|no|nope|maybe|i don'?t know|idk|not really|ok|okay)[\s.!]*$/i, replies: ['That is all right. Take your time. I am listening.', 'Okay. Tell me as much or as little as you like.'] },
  { match: /\b(joke|make me laugh|cheer me up)\b/i, replies: ['I tried to write a joke about breathing, but it needed more room to exhale. What usually makes you smile?'] },
  { match: /\bbored\b/i, replies: ['Then let us use it well. What is something small you used to love doing?'] },
  {
    match: /\b(medicine|medication|meds|antidepressants?|pills?|dose|dosage|diagnos\w*|do i have (a |an )?(depression|anxiety|adhd|bipolar|ptsd|ocd|disorder))\b/i,
    replies: ['I cannot diagnose anything or advise on medicine. A doctor or a mental health professional can, and it is a good question to take to them. Would it help to talk about what made you ask?'],
  },
  {
    match: /\b(are you (a )?(real|human|person|bot|robot|ai|therapist|doctor)|who are you|what are you|what can you do|how do you work)\b/i,
    replies: ['I am a small demo of Yokisha’s Mental Health Chatbot, not a person or a therapist. I check for signs of crisis first, quote one reference chapter, and answer with replies written in advance.'],
  },
  { match: /^(hi+|hey+|hello+|namaste|good (morning|afternoon|evening))\b[\s!.,]*(there)?[\s!.]*$/i, replies: ['Hello, it is nice to have you here. How are you feeling today?', 'Hi again. How is your day treating you?'] },
  { match: /\bhow are you\b/i, replies: ['Thank you for asking. I am only a little program, so I would rather hear about you. How are you, really?'] },
  { match: /^(bye|goodbye|good night|see you)\b/i, replies: ['Take care of yourself. I am here whenever you want to talk again.'] },
  { match: /\b(thanks|thank you|dhanyabad)\b/i, replies: ['You are welcome. I am glad you stopped by.', 'Any time. Be gentle with yourself today.'] },
]

export const feelings: Lines[] = [
  { match: /\b(got|passed|won|finished|finally) (the|my|a|an|it|through)\b/i, replies: ['That is wonderful. How did it feel in the moment you found out?'] },
  {
    match: /\b(not|don'?t feel|isn'?t|never) (so |very |really |feeling |that )?(good|great|okay|ok|fine|well|happy)\b/i,
    replies: ['I am sorry today is hard. You do not have to explain it neatly. What is weighing on you the most?'],
  },
  {
    match: /\b(abus\w*|hits me|hit me|unsafe|violen\w*|assault\w*|raped?)\b/i,
    replies: ['I am sorry. You deserve to be safe, and this is not your fault. If you are in danger now, please call your local emergency number. findahelpline.com lists people who can help you privately. Is there someone safe you could reach today?'],
  },
  {
    match: /\b(hopeless|worthless|numb|empty|feel(ing)? nothing|give up|giving up|depress\w*|pointless)\b/i,
    replies: ['That sounds very heavy, and I am glad you said it. Feelings like this deserve real support, so please think about telling someone you trust or a professional. How long has it felt this way?'],
  },
  {
    match: /\b(overwhelm\w*|stress\w*|pressure|too much|burn(t|ed)? ?out|exhausted)\b/i,
    replies: ['That sounds like a lot to carry at once. If you could put down just one thing today, what would it be?', 'It makes sense to feel stretched. Would a slow minute of breathing help before we go on?'],
  },
  {
    match: /\b(anxi\w*|worr\w*|nervous|panic\w*|scared|afraid|overthink\w*)\b/i,
    replies: ['Worry can be very loud. Try naming three things you can see around you right now. What is the worry telling you?', 'That sounds uncomfortable. You can try the breathing button below, then tell me what is on your mind.'],
  },
  {
    match: /\b(lonely|alone|no friends|nobody|no one|left out|miss (my|him|her|them|home))\b/i,
    replies: ['Feeling alone can hurt a lot. Is there one person you could send a small message to today, even just hello?', 'I am glad you told me. Who do you feel most like yourself around?'],
  },
  {
    match: /\b(died|death|passed away|grie\w*|funeral|lost my)\b/i,
    replies: ['I am so sorry for your loss. There is no right way to feel about it. Would you like to tell me something about them?'],
  },
  { match: /\b(sad|cry\w*|upset|heartbroken|hurt|low|broke up|breakup|bad day|terrible|awful)\b/i, replies: ['I am sorry it hurts. You do not need to hurry past it. Do you want to tell me what happened?', 'That sounds painful. What would feel kind to yourself right now?'] },
  { match: /\b(angry|anger|furious|mad|frustrat\w*|annoyed|irritat\w*)\b/i, replies: ['Anger often shows up when something matters. What felt unfair about it?'] },
  { match: /\b(can'?t sleep|sleep\w*|insomnia|tired|awake)\b/i, replies: ['Being tired makes everything feel bigger. What is usually on your mind when you try to rest?'] },
  { match: /\b(exams?|study|studying|assignments?|job|work|boss|interview|fail\w*)\b/i, replies: ['That can take up a lot of room in your head. What is the smallest next step you could take, just for today?'] },
  { match: /\b(happy|great|good|excited|proud|better|fine|okay|ok|well|grateful)\b/i, replies: ['I love hearing that. What made the difference today?', 'That is good to hear. Is there a small moment from today you want to keep?'] },
]
