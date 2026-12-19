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

export type Lines = { match: RegExp; replies: string[] }

export const small: Lines[] = [
  { match: /\b(joke|make me laugh|cheer me up)\b/i, replies: ['I tried to write a joke about breathing, but it needed more room to exhale. What usually makes you smile?', 'My best joke is that I am a chatbot asking people to spend less time on screens. Who in your life makes you laugh the most?'] },
  { match: /\bbored\b/i, replies: ['Then let us use it well. What is something small you used to love doing?'] },
  {
    match: /\b(medicines?|medications?|meds|antidepressants?|pills?|dose|dosage|diagnos\w*|do i have (a |an )?(depression|anxiety|adhd|bipolar|ptsd|ocd|autism|disorder))\b/i,
    replies: ['I cannot diagnose anything or advise on medicine, but a doctor can, and it is a good question to take to them. It helps to write down what you have noticed, how long it has lasted and how it affects your days. What made you wonder about it?'],
  },
  {
    match: /\b(are you (a )?(real|human|person|bot|robot|ai|therapist|doctor)|who are you|what are you|what can you do|how do you work)\b/i,
    replies: ['I am a demo of Yokisha’s Mental Health Chatbot, not a person or a therapist. I look for signs of crisis first. Then I listen, suggest small things that may help, and quote a reference chapter when you ask about mental health or stigma.'],
  },
  { match: /^(hi+|hey+|hello+|namaste|good (morning|afternoon|evening))\b[\s!.,]*(there)?[\s!.]*$/i, replies: ['Hello, it is nice to have you here. How are you feeling today?', 'Hi again. How is your day treating you?'] },
  { match: /\bhow are you\b/i, replies: ['Thank you for asking. I am only a program, so I would rather hear about you. How are you, really?'] },
  { match: /^(bye|goodbye|good night|see you)\b/i, replies: ['Take care of yourself. I am here whenever you want to talk again.'] },
  { match: /\b(thanks|thank you|dhanyabad|that helps?|that helped)\b/i, replies: ['You are welcome. I am glad you stopped by. Is there anything else on your mind?', 'Any time. Be gentle with yourself today.'] },
]

export const facts: Lines[] = [
  { match: /\b(cbt|cognitive behaviou?ral)\b/i, replies: ['Cognitive behavioural therapy, or CBT, is a talking therapy that looks at how thoughts, feelings and actions affect each other. You practise noticing an unhelpful thought, testing it, and trying a different response. It is often used for anxiety and depression.'] },
  { match: /\bpanic attacks?\b/i, replies: ['A panic attack is a sudden rush of fear with strong body signs, such as a racing heart, short breath or shaking. It feels frightening, usually peaks within minutes, and passes. If it is your first time, or you have chest pain, get checked by a doctor.'] },
  { match: /\b(therapy|therapists?|counsell?(or|ing)|psychologists?|psychiatrists?)\b/i, replies: ['Therapy is a private conversation with someone trained to help you understand a problem and practise ways through it. A psychologist or counsellor mainly talks with you, while a psychiatrist is a doctor who can also prescribe. You do not need to be in crisis to go.'] },
  { match: /\b(mindfulness|meditat\w*|grounding)\b/i, replies: ['Grounding means bringing your attention back to the present. One way is to name five things you can see, four you can feel, three you can hear, two you can smell and one you can taste. Mindfulness is the same idea, practised a little each day.'] },
]

export type Topic = { name: string; match: RegExp; open: string[]; more: string[]; tips: string[] }

export const topics: Topic[] = [
  {
    name: 'win',
    match: /\b(i('ve| have)? (just |finally )?(got (the|my|a|an|it|in)|passed|won|finished)|good (day|news)|so happy|proud|excited|grateful)\b/i,
    open: ['That is lovely to hear. What was the best part of it?'],
    more: ['I like that. What did you do that helped it happen?', 'Who would enjoy hearing about this from you?'],
    tips: ['Write down one line about it tonight, so you can come back to it on a harder day. What would the line say?'],
  },
  {
    name: 'safety',
    match: /\b(abus\w*|hits me|hit me|beats me|unsafe|violen\w*|assault\w*|rap(e|ed)|molest\w*|harass\w*|touched me)\b/i,
    open: ['I am sorry. You deserve to be safe, and this is not your fault. If you are in danger now, call the police, 100 in Nepal, or your local emergency number. Is there someone safe you could reach today?'],
    more: ['Thank you for trusting me with that. You do not have to handle it alone or prove anything to be helped. Who is one adult, friend or relative you feel safe with?', 'What happened is not your fault. Are you somewhere safe right now?'],
    tips: ['If you can, get to a place with other people and tell one person you trust exactly what you told me. findahelpline.com lists services that will listen privately. Are you safe where you are now?'],
  },
  {
    name: 'grief',
    match: /\b(died|passed away|grie\w*|funeral|lost my (mom|mum|mother|dad|father|grand\w*|brother|sister|friend|dog|cat|pet|baby|son|daughter|husband|wife))\b/i,
    open: ['I am so sorry for your loss. There is no right way to feel about it. Would you like to tell me something about them?'],
    more: ['They clearly matter a great deal to you. What do you miss the most?', 'Grief often comes in waves, even on ordinary days. Who is around you at the moment?'],
    tips: ['You do not need to get over it on a schedule. It can help to eat, rest, and share one memory of them with someone who knew them. Who could you share one with?'],
  },
  {
    name: 'breakup',
    match: /\b(dumped|broke up|break ?up|broken up|heartbroken|my ex|cheated|divorce)\b/i,
    open: ['Ouch, I am sorry. Even when people joke about it, being left hurts. How are you holding up today?'],
    more: ['That makes sense. You lost a person and also the plans that came with them. Which part hurts the most?', 'What do you find yourself replaying?'],
    tips: ['For now, keep it simple: mute their updates, keep to your meals and sleep, and plan one thing with a friend this week. Missing them does not mean you should go back. Which of those feels possible?'],
  },
  {
    name: 'friend',
    match: /\b((best |close )?friends?('s)? .{0,40}(stopped|ignor\w*|fight|fought|angry|mad|left|talk\w*|mean|hate\w*|replac\w*|betray\w*|avoid\w*)|fought with|argu(ed|ment)|ghosted|left out|excluded|bull(y|ied|ying))\b/i,
    open: ['That hurts, especially with someone who matters to you. Did something happen between you, or did it come out of nowhere?'],
    more: ['Thank you for being honest about it. What do you wish they understood about your side?', 'It sounds as if you still care about this. What would you want things to look like a week from now?', 'What do you think it looked like from their side?'],
    tips: [
      'A short, honest message often works better than a perfect one. Something like: “I have been thinking about what happened. I am sorry for my part, and I miss you. Can we talk?” Then give them time to answer. What would you change in it?',
      'If they need space, you can respect it and still leave the door open: say it once, kindly, and do not chase. Who else could you lean on while you wait?',
    ],
  },
  {
    name: 'family',
    match: /\b((my )?(dad|father|mom|mum|mother|parents?|family)\b.{0,60}\b(mad|angry|disappoint\w*|yell\w*|shout\w*|compar\w*|pressure|strict|fight\w*|crazy|understand|control\w*|expect\w*|says?|thinks?))\b/i,
    open: ['That is a hard place to be, when the people at home are part of what hurts. What are you most worried they will say or do?'],
    more: ['That would weigh on anyone. How do you usually cope when it gets tense at home?', 'Is there one person in the family who tends to understand you better?'],
    tips: ['Pick a calm moment and start with how you feel instead of what they did: “I am struggling, and I need you to listen before you give advice.” If that is too hard face to face, a message or a relative you trust can help. Which would be easier for you?'],
  },
  {
    name: 'panic',
    match: /\b(panic\w*|heart (is )?racing|can'?t breathe)\b/i,
    open: ['That is frightening, but panic does pass, usually within minutes. Put both feet on the floor and breathe out slowly, longer than you breathe in. Is it happening right now?'],
    more: ['Stay with the slow out-breath. What are three things you can see around you?', 'Do you notice anything that tends to come just before it?'],
    tips: ['Breathe in for four and out for six, a few times. Then name five things you can see and press your feet into the floor. Do not fight the feeling; let it rise and fall. The breathing button below can keep time for you. If you ever have chest pain or faint, get medical help.'],
  },
  {
    name: 'worry',
    match: /\b(anxi\w*|worr\w*|nervous|scared|afraid|fear|overthink\w*)\b/i,
    open: ['Worry can be very loud. What is it telling you will happen?'],
    more: ['If a friend had that same thought, what would you say to them?', 'How much of that is in your hands, and how much is not?', 'When did you first notice it today?'],
    tips: ['Try writing the worry down, then split it in two: what you can act on today and what you cannot. Do one small thing from the first list and park the rest until a set time tomorrow. What would go on the first list?'],
  },
  {
    name: 'sleep',
    match: /\b(can'?t sleep|sleep\w*|insomnia|awake all night|nightmares?)\b/i,
    open: ['Not sleeping makes everything feel bigger. What is usually on your mind when you try to rest?'],
    more: ['How long has it been like this?', 'What does the last hour before bed usually look like for you?'],
    tips: ['A few things help many people: wake at the same time each day, keep your phone out of reach, and stop caffeine after lunch. If you are still awake after about twenty minutes, get up and do something quiet until you feel sleepy. If it goes on for weeks, see a doctor. Which one could you try tonight?'],
  },
  {
    name: 'applications',
    match: /\b(appl(y|ied|ying|ications?)|admissions?|visas?|scholarships?|universit(y|ies)|reject(ed|ion|ions)?|waitlist\w*)\b/i,
    open: ['I cannot see why they are not going through, and I do not want to guess. Common reasons are a missed requirement, a general statement, or simply many strong applicants, which says little about your worth. Have they given you a reason, or have you heard nothing?'],
    more: ['Waiting without answers is tiring, and it is easy to take it personally. Which one were you hoping for the most?', 'How many are you still waiting to hear from?'],
    tips: ['Two things you can do: write to one of them and politely ask for feedback, and ask someone who has been accepted to read your strongest application. Change one thing at a time, then send the next one. Who could read it for you?'],
  },
  {
    name: 'study',
    match: /\b(exams?|tests?|study|studying|assignments?|homework|college|school|grades?|marks|thesis|deadline)\b/i,
    open: ['That takes up a lot of room in your head. Is it the work itself, or what people will think about the result?'],
    more: ['One result says how one day went, not what you are able to do. What is the part you are dreading most?', 'What is already done, even if it feels small?'],
    tips: ['Choose the smallest useful piece and work on it for twenty-five minutes with your phone in another room, then take a real break. If you have already had a bad result, ask the teacher which two things would change it most. What is your smallest piece?'],
  },
  {
    name: 'work',
    match: /\b(job|work|boss|manager|interview|rejected|unemployed|fired|coworkers?|colleagues?)\b/i,
    open: ['Work can follow you home like that. What has been the hardest part lately?'],
    more: ['How long have you been carrying this?', 'What would make next week even slightly easier?'],
    tips: ['Write down what is being asked of you, mark what truly has to happen this week, and take the rest to your manager as a question: “Which of these should come first?” What would be at the top?'],
  },
  {
    name: 'low',
    match: /\b(burden|hopeless|worthless|useless|numb|empty|nothing matters|feel(ing)? nothing|giv(e|ing) up|depress\w*|pointless|hate my ?self|ugly|not (good )?enough|failure|no point|a point)\b/i,
    open: ['That sounds very heavy, and I am glad you said it out loud. How long has it felt this way?'],
    more: ['Thank you for telling me. Does it stay all day, or are there moments when it lifts a little?', 'When your mind speaks to you like that, does it sound like your own voice or someone else’s?', 'Who knows that you have been feeling like this?'],
    tips: ['When everything feels heavy, aim small: drink some water, eat something, step outside for five minutes. Then tell one person, “I have not been okay lately.” If it has lasted two weeks or more, a doctor or counsellor can really help. Who would you tell first?'],
  },
  {
    name: 'stress',
    match: /\b(overwhelm\w*|stress\w*|pressure|too much|burn(t|ed)? ?out|exhausted|tired|drained)\b/i,
    open: ['That sounds like a lot to carry at once. What is taking the most out of you right now?'],
    more: ['No wonder you feel stretched. When did you last have a proper break?', 'If you could put down just one thing this week, what would it be?'],
    tips: ['Put everything in your head onto paper, then circle only the one thing that cannot wait until tomorrow. Do that, and let the rest sit for tonight. What would you circle?'],
  },
  {
    name: 'lonely',
    match: /\b(lonely|alone|no friends|nobody|no one|miss (my|him|her|them|home)|homesick)\b/i,
    open: ['Feeling alone can hurt a lot, even with people nearby. Has it been like this for a while, or is today worse?'],
    more: ['Who do you feel most like yourself around, even if you have not spoken lately?', 'What do you miss the most about feeling close to someone?'],
    tips: ['Start smaller than a big talk: send one person a photo, a song or “this made me think of you.” Being around people counts too, such as a class, a library or a walk. Who could get that message?'],
  },
  {
    name: 'anger',
    match: /\b(angry|anger|furious|mad|frustrat\w*|annoyed|irritat\w*|unfair)\b/i,
    open: ['Anger often shows up when something matters. What felt unfair about it?'],
    more: ['That would bother me too, if I were a person. What did you want to say in that moment?', 'Is there something under the anger, such as hurt or worry?'],
    tips: ['Give your body somewhere to put it first: a fast walk, cold water, or a message you write and do not send. Once it drops, say the one thing you need. What is that one thing?'],
  },
  {
    name: 'nepali',
    match: /\b(dukha|dukkha|dikka|dherai|malai|lagyo|lagcha|lagchha|garho|ekdam|chinta|eklo)\b|[\u0900-\u097f]/i,
    open: ['Sunera dukha lagyo. Ma sanga bistarai kura garnus. Ke bhayo? (My Nepali is small. English works best here.)'],
    more: ['Ma sundai chhu. Aru ke bhayo?'],
    tips: ['Aafno manko kura ek jana bishwasilo manche lai bhannus. Nepal ma 1166 ma pani phone garna sakinchha.'],
  },
  {
    name: 'sad',
    match: /\b(sad|cry\w*|upset|hurts?|low|bad day|terrible|awful|(not|don'?t feel|isn'?t) (so |very |really |feeling |that )?(good|great|okay|ok|fine|well|happy))\b/i,
    open: ['I am sorry today is hard. You do not have to explain it neatly. What happened?'],
    more: ['That sounds painful. What part of it stays with you the most?', 'What would feel kind to yourself right now?'],
    tips: ['You do not have to fix the feeling tonight. Do one gentle thing, such as a shower, a warm drink or a walk, and tell someone you trust that today was hard. Which sounds bearable?'],
  },
  {
    name: 'fine',
    match: /\b(happy|great|good|better|fine|okay|ok|well)\b/i,
    open: ['That is good to hear. What made the difference today?'],
    more: ['Is there a small moment from today you want to keep?'],
    tips: ['Notice what helped today, and plan to do it once more this week. What was it?'],
  },
]

export const helped = 'I am concerned about you, and I have put helplines on the screen. Please reach a real person now.'
export const helpedOther = 'Helplines are on the screen. Stay with the person if you can, ask them directly, and bring in someone you both trust.'

export const beside = [
  'I am still here. Are you somewhere safe right now, and is anyone with you?',
  'Thank you for staying with me. Who could you call or message this minute? “Can you stay on the phone with me?” is enough.',
  'Is there anything near you that you could use to hurt yourself? If so, please move away from it or ask someone to take it, then call one of the numbers here.',
  'Feelings this strong do change, even when it does not seem so. Please let a real person in on it now. Calling one of the numbers here is the best next step.',
]

export const open = [
  'I am listening. Can you tell me a little more about what happened?',
  'Thank you for telling me. How did that leave you feeling?',
  'I want to understand it properly. What part of it matters most to you?',
  'What do you think you need most right now: to be heard, to find a next step, or just a break from it?',
  'What would a slightly better version of today look like?',
]
