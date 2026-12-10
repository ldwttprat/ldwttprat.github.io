// Original brief paraphrases of Wilhelm (1924), Book I. Bit zero is the bottom line.
// Chinese names checked against Hon, Stanford Encyclopedia of Philosophy, Appendix 3.
const hexagramReadings = {
  "63": {
    "number": 1,
    "name": "The Creative",
    "reading": "Heaven in continuous motion. Creative strength needs sustained effort and a sense of timing; the dragons in the line texts appear at different stages of readiness.",
    "chinese": "乾"
  },
  "0": {
    "number": 2,
    "name": "The Receptive",
    "reading": "Earth supports whatever grows upon it. The emphasis falls on receptivity, endurance, and the capacity to carry things through; the judgment pictures the steadiness of a mare.",
    "chinese": "坤"
  },
  "17": {
    "number": 3,
    "name": "Difficulty at the Beginning",
    "reading": "Thunder stirs beneath rain clouds. New growth meets resistance, like a shoot pushing through soil. The first task is to organize the confusion and gather help.",
    "chinese": "屯"
  },
  "34": {
    "number": 4,
    "name": "Youthful Folly",
    "reading": "A spring emerges beneath a mountain. The image concerns learning through uncertainty, with patience from the teacher and willingness from the learner.",
    "chinese": "蒙"
  },
  "23": {
    "number": 5,
    "name": "Waiting",
    "reading": "Clouds gather above heaven, but the rain has yet to fall. The concern is how to prepare and sustain yourself while conditions develop in their own time.",
    "chinese": "需"
  },
  "58": {
    "number": 6,
    "name": "Conflict",
    "reading": "Heaven and water move apart. Incompatible aims create a dispute; clarify the terms of a relationship early, and consider mediation before pressing a quarrel to its limit.",
    "chinese": "訟"
  },
  "2": {
    "number": 7,
    "name": "The Army",
    "reading": "Water gathers unseen within the earth. Organized strength depends on discipline, responsible leadership, and the support of the people who make collective action possible.",
    "chinese": "師"
  },
  "16": {
    "number": 8,
    "name": "Holding Together",
    "reading": "Water flows across the earth and gathers. People form a lasting association around shared purposes and a trustworthy center; the question is what holds them together.",
    "chinese": "比"
  },
  "55": {
    "number": 9,
    "name": "The Taming Power of the Small",
    "reading": "Wind moves across heaven, gathering clouds without yet bringing rain. Large effects are difficult to achieve; small improvements and restrained influence can prepare the way.",
    "chinese": "小畜"
  },
  "59": {
    "number": 10,
    "name": "Treading",
    "reading": "The judgment imagines stepping on a tiger’s tail. Conduct matters when approaching something powerful or dangerous; awareness of your position can keep an encounter from becoming a disaster.",
    "chinese": "履"
  },
  "7": {
    "number": 11,
    "name": "Peace",
    "reading": "Earth above heaven brings their movements into contact. Those with power and those without it can meet and cooperate. The favorable arrangement needs continuing care.",
    "chinese": "泰"
  },
  "56": {
    "number": 12,
    "name": "Standstill",
    "reading": "Heaven and earth draw apart. Communication fails, and useful action becomes difficult. The reading concerns preserving integrity when the surrounding order offers little support.",
    "chinese": "否"
  },
  "61": {
    "number": 13,
    "name": "Fellowship with Men",
    "reading": "Fire rises toward heaven. Shared work becomes possible when people gather around a purpose wider than private loyalties. Difference can belong within that fellowship.",
    "chinese": "同人"
  },
  "47": {
    "number": 14,
    "name": "Possession in Great Measure",
    "reading": "Fire shines high in heaven. Resources and influence bring responsibilities; the concern is how to use abundance with clarity and generosity.",
    "chinese": "大有"
  },
  "4": {
    "number": 15,
    "name": "Modesty",
    "reading": "A mountain is held within the earth. Strength need not advertise itself. The image turns attention toward correcting excess and giving support where it is lacking.",
    "chinese": "謙"
  },
  "8": {
    "number": 16,
    "name": "Enthusiasm",
    "reading": "Thunder emerges from the earth. Music and shared feeling can move a group to act. Leadership works through responsiveness to what people can willingly join.",
    "chinese": "豫"
  },
  "25": {
    "number": 17,
    "name": "Following",
    "reading": "Thunder rests within the lake. Circumstances call for adaptation, including knowing when to stop and recover. Following someone also requires judgment about where they are going.",
    "chinese": "隨"
  },
  "38": {
    "number": 18,
    "name": "Work on What Has Been Spoiled",
    "reading": "Wind is trapped beneath a mountain, and a vessel’s contents have decayed. Damage caused by neglect can be repaired, with attention to its causes and to preventing its return.",
    "chinese": "蠱"
  },
  "3": {
    "number": 19,
    "name": "Approach",
    "reading": "Earth borders the lake as strong lines grow from below. A favorable opening invites generous teaching and practical engagement. The text also warns that the season will change.",
    "chinese": "臨"
  },
  "48": {
    "number": 20,
    "name": "Contemplation",
    "reading": "Wind passes over the earth. A person observes the wider world while also being observed. The image links careful attention with the example set for others.",
    "chinese": "觀"
  },
  "41": {
    "number": 21,
    "name": "Biting Through",
    "reading": "Something obstructs the mouth. The obstacle must be dealt with before the jaws can close; thunder and lightning also picture the clarity and force required to administer justice.",
    "chinese": "噬嗑"
  },
  "37": {
    "number": 22,
    "name": "Grace",
    "reading": "Fire lights the foot of a mountain. Form and ornament can make ordinary life more intelligible and pleasing, but appearances alone cannot settle a serious decision.",
    "chinese": "賁"
  },
  "32": {
    "number": 23,
    "name": "Splitting Apart",
    "reading": "A mountain rests on an eroding base. Something supporting the situation is giving way. The image directs attention to foundations and to the people on whom authority depends.",
    "chinese": "剝"
  },
  "1": {
    "number": 24,
    "name": "Return",
    "reading": "Thunder stirs beneath the earth, and one solid line returns at the bottom. Renewal begins quietly. Early growth needs rest and protection before it can gather strength.",
    "chinese": "復"
  },
  "57": {
    "number": 25,
    "name": "Innocence",
    "reading": "Thunder moves beneath heaven, awakening life. The concern is action without manipulation or a hidden agenda. Unexpected events can still occur even when someone has acted honestly.",
    "chinese": "无妄"
  },
  "39": {
    "number": 26,
    "name": "The Taming Power of the Great",
    "reading": "Heaven is held within a mountain. Powerful capacities need cultivation and restraint. Study and the accumulated experience of earlier people help turn strength into useful action.",
    "chinese": "大畜"
  },
  "33": {
    "number": 27,
    "name": "The Corners of the Mouth",
    "reading": "The figure resembles an open mouth. What enters and leaves it matters: food, speech, and the things through which people sustain themselves and others.",
    "chinese": "頤"
  },
  "30": {
    "number": 28,
    "name": "Preponderance of the Great",
    "reading": "A roof beam bends under a load its ends cannot support. Ordinary arrangements are under exceptional pressure. The situation calls for a considered change before the structure gives way.",
    "chinese": "大過"
  },
  "18": {
    "number": 29,
    "name": "The Abysmal",
    "reading": "Water flows through one ravine after another. Repeated danger calls for steadiness and close attention to each passage, as water continues through the terrain without abandoning its course.",
    "chinese": "習坎"
  },
  "45": {
    "number": 30,
    "name": "The Clinging",
    "reading": "Fire needs something to burn. Clarity depends on what sustains it, and on choosing that support well. The doubled flame pictures light carried onward.",
    "chinese": "離"
  },
  "28": {
    "number": 31,
    "name": "Influence",
    "reading": "A lake sits on a mountain. Attraction and responsiveness make an encounter possible. The image gives particular weight to openness and the willingness to receive another person’s influence.",
    "chinese": "咸"
  },
  "14": {
    "number": 32,
    "name": "Duration",
    "reading": "Thunder and wind work together. Lasting commitments require movement and renewal over time. Constancy concerns the direction of a life or relationship, through changing circumstances.",
    "chinese": "恆"
  },
  "60": {
    "number": 33,
    "name": "Retreat",
    "reading": "The mountain rises beneath a heaven it cannot reach. Withdrawal can preserve strength when circumstances turn unfavorable. The emphasis is on measured distance rather than an angry confrontation.",
    "chinese": "遯"
  },
  "15": {
    "number": 34,
    "name": "The Power of the Great",
    "reading": "Thunder sounds above heaven. Strength has gained momentum, making restraint more consequential. The question is whether power serves a defensible purpose.",
    "chinese": "大壯"
  },
  "40": {
    "number": 35,
    "name": "Progress",
    "reading": "The sun rises over the earth, illuminating a wider area. Recognition and opportunity increase. Clear conduct helps make good use of that visibility.",
    "chinese": "晉"
  },
  "5": {
    "number": 36,
    "name": "Darkening of the Light",
    "reading": "Light sinks beneath the earth. A hostile setting makes open expression dangerous. The reading concerns protecting clarity and conviction while limiting how much you expose.",
    "chinese": "明夷"
  },
  "53": {
    "number": 37,
    "name": "The Family",
    "reading": "Wind comes from fire, carrying an influence outward. Household relationships provide the setting; reliable speech and consistent conduct help establish trust. The old text assigns sharply differentiated family roles.",
    "chinese": "家人"
  },
  "43": {
    "number": 38,
    "name": "Opposition",
    "reading": "Fire rises while lake water settles downward. People can share a setting yet move toward different ends. Small areas of cooperation may be possible without erasing the difference.",
    "chinese": "睽"
  },
  "20": {
    "number": 39,
    "name": "Obstruction",
    "reading": "Water lies ahead of a steep mountain. An impasse calls for reassessment and help from others. Forcing the same route can deepen the difficulty.",
    "chinese": "蹇"
  },
  "10": {
    "number": 40,
    "name": "Deliverance",
    "reading": "Thunder and rain release accumulated tension. An obstacle is loosening. Deal with what still needs attention, then allow ordinary life to resume rather than prolonging the crisis.",
    "chinese": "解"
  },
  "35": {
    "number": 41,
    "name": "Decrease",
    "reading": "The lake gives up moisture to the mountain. Reduction can mean simplifying what you demand or offer. Sincerity gives a small offering value; excessive depletion weakens the whole arrangement.",
    "chinese": "損"
  },
  "49": {
    "number": 42,
    "name": "Increase",
    "reading": "Wind and thunder strengthen one another. Those with resources can support those who have less. The opportunity also calls for learning from good examples and correcting your own faults.",
    "chinese": "益"
  },
  "31": {
    "number": 43,
    "name": "Break-through",
    "reading": "A swollen lake stands above heaven. Accumulated pressure demands a clear decision and an open statement. The reading favors resolve while warning against turning confrontation into violence.",
    "chinese": "夬"
  },
  "62": {
    "number": 44,
    "name": "Coming to Meet",
    "reading": "Wind moves beneath heaven, and a single yielding line enters from below. An apparently small encounter can become influential. The text urges attention to consequences before committing.",
    "chinese": "姤"
  },
  "24": {
    "number": 45,
    "name": "Gathering Together",
    "reading": "Water collects into a lake above the earth. People gather through shared purposes and ritual. A large assembly also needs preparation for conflict or unexpected demands.",
    "chinese": "萃"
  },
  "6": {
    "number": 46,
    "name": "Pushing Upward",
    "reading": "Wood grows within the earth. Progress accumulates through patient effort, like a plant finding its way upward. Small gains and support from others make the ascent possible.",
    "chinese": "升"
  },
  "26": {
    "number": 47,
    "name": "Oppression",
    "reading": "Water drains from a lake. Resources and influence are restricted, and words may carry little weight. The central concern is sustaining conviction under exhausting conditions.",
    "chinese": "困"
  },
  "22": {
    "number": 48,
    "name": "The Well",
    "reading": "A well supplies water as people come and go. Shared sources of nourishment need maintenance and access. A rope that falls short or a broken vessel can prevent available water from reaching anyone.",
    "chinese": "井"
  },
  "29": {
    "number": 49,
    "name": "Revolution",
    "reading": "Fire and lake water contend. The image of an animal changing its coat extends to a change of political order. Timing, trust, and a compelling reason matter when replacing an established arrangement.",
    "chinese": "革"
  },
  "46": {
    "number": 50,
    "name": "The Cauldron",
    "reading": "Wood feeds fire beneath a cooking vessel. Raw material becomes nourishment fit to share. The vessel also carries the cultural and ritual work of sustaining a community.",
    "chinese": "鼎"
  },
  "9": {
    "number": 51,
    "name": "The Arousing",
    "reading": "Thunder follows thunder. Shock unsettles familiar habits and prompts self-examination. The text pictures someone preserving composure well enough to keep hold of the ritual vessels.",
    "chinese": "震"
  },
  "36": {
    "number": 52,
    "name": "Keeping Still",
    "reading": "Mountain stands against mountain. Stillness involves knowing where to stop and settling attention on what is present. Action and rest each have their appropriate moment.",
    "chinese": "艮"
  },
  "52": {
    "number": 53,
    "name": "Development",
    "reading": "A tree grows on a mountain; wild geese advance through the line texts. Gradual development needs secure footing at each stage. Durable growth takes time to establish.",
    "chinese": "漸"
  },
  "11": {
    "number": 54,
    "name": "The Marrying Maiden",
    "reading": "Thunder moves above a lake. A young woman enters a marriage on unequal terms. The reading concerns the limits of a subordinate position and the consequences of entering a relationship hastily.",
    "chinese": "歸妹"
  },
  "13": {
    "number": 55,
    "name": "Abundance",
    "reading": "Thunder and lightning arrive together. Clarity and action coincide in a moment of fullness, like the sun at noon. Such intensity cannot last indefinitely.",
    "chinese": "豐"
  },
  "44": {
    "number": 56,
    "name": "The Wanderer",
    "reading": "Fire travels across a mountain. A stranger has limited standing and cannot assume the security of home. Tact, modest expectations, and care for temporary shelter matter.",
    "chinese": "旅"
  },
  "54": {
    "number": 57,
    "name": "The Gentle",
    "reading": "Wind follows wind; roots penetrate the ground. Repeated, focused influence works gradually. A clear direction gives small efforts the chance to accumulate.",
    "chinese": "巽"
  },
  "27": {
    "number": 58,
    "name": "The Joyous",
    "reading": "Two lakes replenish each other. Conversation and shared practice sustain learning and pleasure. Joy rests on an inner steadiness that can support an open manner.",
    "chinese": "兌"
  },
  "50": {
    "number": 59,
    "name": "Dispersion",
    "reading": "Wind moves over water, loosening what has hardened. Shared ritual and purpose can ease the divisions that isolate people. The reading concerns how to bring separated energies into relation again.",
    "chinese": "渙"
  },
  "19": {
    "number": 60,
    "name": "Limitation",
    "reading": "A lake can hold only so much water. Measures and boundaries make practical life possible. Restrictions become damaging when they are too severe to sustain.",
    "chinese": "節"
  },
  "51": {
    "number": 61,
    "name": "Inner Truth",
    "reading": "Wind moves across a lake, making an invisible influence visible. Sincerity supports trust and understanding. The image asks for patient attention to the circumstances of another person.",
    "chinese": "中孚"
  },
  "12": {
    "number": 62,
    "name": "Preponderance of the Small",
    "reading": "Thunder sounds close above a mountain. The text pictures a bird whose flight should stay low. Modest aims and unusual care with small matters suit the situation.",
    "chinese": "小過"
  },
  "21": {
    "number": 63,
    "name": "After Completion",
    "reading": "Water stands above fire, an arrangement that can cook but also boil dry. Things have reached an order that needs watching. Completion brings its own opportunities for disorder.",
    "chinese": "既濟"
  },
  "42": {
    "number": 64,
    "name": "Before Completion",
    "reading": "Fire rises above water while their movements pull apart. A crossing is still unfinished. The fox in the judgment nearly makes it, then wets its tail; care is needed through the last part.",
    "chinese": "未濟"
  }
};
