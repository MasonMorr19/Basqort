// ═══════════════════════════════════════════════════════════════════════════════
// STRENGTHSFINDER SOUL CARTOGRAPHY — Mason's Inner Library
// Deliberative • Intellection • Restorative • Connectedness • Strategic
// ═══════════════════════════════════════════════════════════════════════════════

export const SOUL_WORDS = {
  deliberative: {
    name: "ОСМОТРИТЕЛЬНОСТЬ",
    en: "Deliberative",
    essence: "The art of thinking before speaking, of weighing consequences",
    words: [
      ["осторожность", "caution"],
      ["взвешенность", "deliberation"],
      ["рассудительность", "prudence"],
      ["серьёзность", "seriousness"],
      ["основательность", "thoroughness"],
      ["вдумчивость", "thoughtfulness"],
      ["сдержанность", "restraint"],
      ["предусмотрительность", "foresight"],
      ["благоразумие", "wisdom"],
      ["трезвость", "sobriety"],
      ["уравновешенность", "composure"],
      ["обдуманность", "premeditation"],
    ],
    strugatsky: "Rumata thought before he acted—and that restraint was his greatest burden."
  },

  intellection: {
    name: "МЫСЛИТЕЛЬНОСТЬ",
    en: "Intellection",
    essence: "The deep well of introspection, the love of thought itself",
    words: [
      ["размышление", "contemplation"],
      ["созерцание", "meditation"],
      ["погружённость", "immersion"],
      ["интроспекция", "introspection"],
      ["углублённость", "depth"],
      ["сосредоточенность", "concentration"],
      ["философствование", "philosophizing"],
      ["умозрение", "speculation"],
      ["рефлексия", "reflection"],
      ["самоанализ", "self-analysis"],
      ["теоретизирование", "theorizing"],
      ["интеллектуальность", "intellectuality"],
    ],
    strugatsky: "Vecherovsky had an inhuman brain—conclusions no one else could reach."
  },

  restorative: {
    name: "ВОССТАНОВЛЕНИЕ",
    en: "Restorative",
    essence: "The compulsion to fix, to heal, to make whole what was broken",
    words: [
      ["исправление", "correction"],
      ["починка", "repair"],
      ["восстановление", "restoration"],
      ["излечение", "healing"],
      ["улучшение", "improvement"],
      ["устранение", "elimination"],
      ["совершенствование", "perfection"],
      ["возрождение", "rebirth"],
      ["реставрация", "renovation"],
      ["оздоровление", "rehabilitation"],
      ["выздоровление", "recovery"],
      ["исцеление", "cure"],
    ],
    strugatsky: "The stalker brings artifacts from the Zone—broken pieces of alien intention, waiting to be understood."
  },

  connectedness: {
    name: "СВЯЗАННОСТЬ",
    en: "Connectedness",
    essence: "The faith that all things link, that coincidence carries meaning",
    words: [
      ["взаимосвязь", "interconnection"],
      ["единство", "unity"],
      ["сопричастность", "communion"],
      ["целостность", "wholeness"],
      ["судьба", "destiny"],
      ["предназначение", "purpose"],
      ["сплочённость", "solidarity"],
      ["общность", "commonality"],
      ["братство", "brotherhood"],
      ["гармония", "harmony"],
      ["соединение", "union"],
      ["круговорот", "cycle"],
    ],
    strugatsky: "The Experiment connected strangers—the universe defending itself through their linked fates."
  },

  strategic: {
    name: "СТРАТЕГИЯ",
    en: "Strategic",
    essence: "The gift of seeing paths where others see walls",
    words: [
      ["предвидение", "foresight"],
      ["планирование", "planning"],
      ["тактика", "tactics"],
      ["маневрирование", "maneuvering"],
      ["расчёт", "calculation"],
      ["альтернатива", "alternative"],
      ["адаптация", "adaptation"],
      ["находчивость", "resourcefulness"],
      ["гибкость", "flexibility"],
      ["проницательность", "insight"],
      ["интуиция", "intuition"],
      ["прозорливость", "clairvoyance"],
    ],
    strugatsky: "In the Zone, you throw nuts to find the path—strategy disguised as superstition."
  }
};

export const getSoulWordsByStrength = (strength) => SOUL_WORDS[strength];

export const getAllSoulWords = () =>
  Object.entries(SOUL_WORDS).flatMap(([key, strength]) =>
    strength.words.map(([ru, en]) => ({
      ru,
      en,
      strength: key,
      strengthName: strength.name,
    }))
  );

export const getStrengthKeys = () => Object.keys(SOUL_WORDS);
