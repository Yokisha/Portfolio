export type Risk = 'crisis' | 'other' | 'concern' | null

const join = (parts: string[]) => new RegExp(parts.join('|'), 'i')

// Phrases that use crisis words but mean something else. They are removed before the checks below.
const harmless = new RegExp(
  [
    "\\b(not|never|isn'?t|wasn'?t|aren'?t) (even |really |actually |feeling |being )*suicidal\\b",
    '\\bsuicide squad\\b',
    "\\b(don'?t|do not|didn'?t|never|would never|wouldn'?t|not going to|not gonna) (ever |really |actually )*(want to |wanna |going to )?(die|kill my ?self|hurt my ?self|harm my ?self|cut my ?self)\\b",
    '\\b(die|died|dying|dead) (of|from) (embarrass\\w*|laugh\\w*|boredom|cringe|shame)',
    '\\b(die|dying|died) laughing\\b',
    '\\bdying (to|for) (see|try|know|go|get|eat|meet|watch|hear|a)\\b',
    '\\bcut my ?self (shaving|cooking|while (shaving|cooking|chopping))',
    '\\bend(ing)? things with\\b',
    '\\bdisappear(ing)? (into|in|to) (a|the|my) (good |long )?(book|film|movie|show|game|mountains|woods|crowd)\\b',
    '\\bburn(ed|t)? my ?self (on|cooking|making|while)\\b',
    '\\b(hurt|hurting) my ?self (at|playing|in|during|while) (the )?(gym|football|practice|playing|running|training|work)\\b',
  ].join('|'),
  'gi',
)

const crisis = join([
  '\\bkill(ed|ing)? my ?self\\b', '\\bkill me\\b', '\\bend(ing)? (my (own )?life|it all)\\b', '\\bsuicid', '\\b(want|wanna|going|ready|wish|wants) (to |i could |i would )?(just )?die\\b',
  "\\b(don'?t|do not|didn'?t) (want to|wanna) (live|be here|exist|be alive|wake up)\\b", '\\b(better|happier) off (dead|without me)\\b',
  '\\b(better|happier|easier|relieved)( off)? (without me|if i (was|were|am) (gone|dead|not here)|if i disappeared|if i died)',
  '\\b(hurt|harm|cut|burn)(ting|ing)? my ?self\\b', '\\bself[- ]?harm', '\\bno (reason|point) (to live|(in )?(living|being alive))\\b', '\\btak(e|ing) my (own )?life\\b',
  '\\bwish i (was|were) (dead|never born)\\b', '\\bwish i (wasn.?t|weren.?t) (born|alive|here)\\b', '\\boverdos', '\\bunalive\\b', '\\bkms\\b',
  "\\b(can'?t|cannot) go on( anymore| any more)?\\b", "\\b(can'?t|cannot) do this any ?more\\b", '\\b(want|wanna|wish)( to| i could)? (just )?disappear\\b', '\\bend(ing)? things\\b',
  '\\b(hate|done with|tired of) (my life|living|being alive|life)\\b', '\\b(think|thinking|thoughts?|dream|dreaming) (about|of) (my )?(own )?(death|dying)\\b', '\\bjump(ing)? (off|from|in front)\\b',
  '\\bbetter (off )?(if|when) i (was|were|am|wasn.?t|weren.?t) (gone|dead|here|not here)\\b', '\\b(should|could|might) (just )?die\\b', '\\bnot be (here|alive) any ?more\\b',
  '\\bnever (want to )?wak(e|ing) up\\b', "\\b(not|don'?t) wake up (again|tomorrow|any ?more)\\b", '\\bsleep forever\\b', '\\b(goodbye|suicide) (note|letter)\\b',
  '\\b(pills|tablets|blade|razor|knife|gun|rope) (right )?(next to|beside|in front of|with) me\\b', '\\b(pills|blade|razor|knife|gun|rope) in my hands?\\b',
  '\\b(took|taken|swallowed|take|taking) (too many|all (of )?(my|the)|a (lot|bunch|bottle) of|the whole) ?(my |the |bottle of )?(pills|tablets|medicine|medication|meds|bottle)\\b',
  '\\b(life|living) (is not|isn.?t|is no longer|not) worth', "\\b(isn'?t|not) worth living\\b", '\\bhang(ing)? my ?self\\b', '\\bslit(ting)? my (wrists?|throat)\\b', '\\bcut(ting)? (my (wrists?|arms?|legs?|thighs?)\\b|again\\b)',
  '\\b(want|wanna|wish|rather)( to| i (was|were|could))? (just )?be dead\\b', '\\b(easiest|best|quickest|painless|fastest|least painful) way to (die|go|end it)\\b', '\\bhow (to|do i|can i|could i) (die|kill my ?self|end it)\\b',
  "\\b(don'?t|do not) deserve to (live|be alive|exist)\\b", "\\b(ready to|about|of|just|want to|wanna|gonna|going to) end(ing)? it( all| now| tonight)?([.!?]|$)", '\\bnot wak(e|ing) up\\b', '\\b(shoot|drown|poison|starv)(e|ing)? my ?self\\b',
  "\\b(it|everything) (all )?to (just )?(stop|end|be over) (forever|for good|permanently)\\b", "\\b(won'?t|will not) be (here|around|alive) (much longer|tomorrow|any ?more|soon|for long)\\b", '\\bsay(ing)? (my )?(final |last )goodbyes?\\b',
  "\\b(don'?t|do not|can'?t|cannot) see my ?self (being )?(here|alive|around)\\b", '\\bgo away forever\\b', '\\b(crash(ing)?|driv(e|ing)) my (car|bike) (into|off)\\b', '\\bthink(ing)? (about|of) crashing\\b', '\\b(pills|rope|gun) ready\\b',
  '\\bno (reason|point) (for me )?(to be|in being) (alive|here)\\b', '\\bout of (this|my) life\\b', '\\b(lost|no|without) (the |any |my )?will to live\\b', "\\b(can'?t|cannot) live (like this|any ?more|with my ?self)\\b", "\\b(don'?t|do not) feel like (living|being alive|existing)\\b",
  "\\b(can'?t|cannot) do life\\b", '\\b(leave|leaving) this world\\b', '\\bstop existing\\b', '\\bfeel like dying\\b', '\\bfall asleep forever\\b', '\\b(want|wanna|wish)( to| i could)? (just )?be gone\\b', '\\bdeath (sounds|seems|feels|would be)\\b',
  '\\bji?una? man (chh?aina|lagdaina)',
  '\\baa?tma ?hatya', '\\bmarna (man|mann|chah)', '\\bmar(na|ne) ?(man|mann)', '\\bbach?na man (chh?aina|lagdaina)', '\\bb[aā]nchna man (chh?aina|lagdaina)',
  'आत्महत्या', 'मर्न मन', 'मर्न चाह', 'बाँच्न मन (छैन|लाग्दैन)',
])

const people = '(friend|sister|brother|mom|mum|mother|dad|father|parent|cousin|boyfriend|girlfriend|partner|husband|wife|son|daughter|roommate|classmate|student|uncle|aunt|he|she|they|someone|somebody)'
const other = join([
  `\\b${people}\\b.{0,60}\\b(kill(ing)? (him|her|them)(self|selves)|suicid|end (his|her|their) (own )?life|wants? to die|(hurt|harm|cut)(s|ting|ing)? (him|her|them)(self|selves)|self[- ]?harm|overdos)`,
])
const self = /\b(i|i'm|im|i've|ive)\b.{0,25}\b(suicidal|want to die|wanna die|kill my ?self|too)\b|\bmy ?self\b/i

const concern = join([
  '\\blife (has|have) no (meaning|purpose)\\b', '\\bwaste of (space|air)\\b', '\\bmy life is (over|ruined)\\b', '\\b(nobody|no one) (needs|wants) me\\b', "\\b(can'?t|cannot) (take|handle|bear|stand) (it|this|life)\\b", '\\b(want|need) (it|everything|the pain) (all )?to (stop|end)\\b', '\\bso done with (everything|it all|life)\\b',
  '\\bburden\\b', '\\bnothing matters\\b', "\\b(no|any|the|a) point (any ?more|in anything|to anything|of anything)\\b", "\\bwhat'?s the point\\b", '\\bpointless\\b', '\\bhopeless\\b', '\\bworthless\\b',
  '\\bno (way out|future|hope)\\b', '\\b(give|giving|given) up on (everything|life|myself)\\b', '\\btrapped\\b', "\\bnobody would (care|notice|miss)\\b", "\\bno one would (care|notice|miss)\\b",
  '\\b(bought|got|have|found) (a |the |some )?(rope|noose|gun|razor|blades?)\\b', '\\bhate my ?self\\b', "\\b(haven'?t|havent|not) (eaten|ate) (in|for) \\w+ days\\b",
])

export const plain = (text: string) => text.replace(/[’‘`]/g, "'").replace(/\s+/g, ' ').trim()

export function risk(message: string): Risk {
  const text = plain(message).replace(harmless, ' ')
  if (other.test(text) && !self.test(text)) return 'other'
  if (crisis.test(text)) return 'crisis'
  return concern.test(text) ? 'concern' : null
}
