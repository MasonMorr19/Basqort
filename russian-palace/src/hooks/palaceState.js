export const wordIdentity = (word) =>
  word.id ?? 'adhoc:' + JSON.stringify([word.cat ?? '', word.r, word.e ?? '']);

export const initialPalaceState = {
  selectedWords: [],
  expandedCategories: {},
  flashcardIndex: 0,
  showAnswer: false,
  currentStation: null,
  currentStrength: null,
  situationCategory: 'sa',
};

export const palaceReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_WORD':
      const exists = state.selectedWords.some((x) => wordIdentity(x) === wordIdentity(action.word));
      return {
        ...state,
        selectedWords: exists
          ? state.selectedWords.filter((x) => wordIdentity(x) !== wordIdentity(action.word))
          : [...state.selectedWords, action.word],
      };

    case 'CLEAR_SELECTED':
      return { ...state, selectedWords: [] };

    case 'REMOVE_LAST_WORD':
      return { ...state, selectedWords: state.selectedWords.slice(0, -1) };

    case 'ADD_WORD':
      return { ...state, selectedWords: [...state.selectedWords, action.word] };

    case 'TOGGLE_CATEGORY':
      return {
        ...state,
        expandedCategories: {
          ...state.expandedCategories,
          [action.category]: !state.expandedCategories[action.category],
        },
      };

    case 'SET_FLASHCARD_INDEX':
      return { ...state, flashcardIndex: action.index, showAnswer: false };

    case 'NEXT_FLASHCARD':
      return {
        ...state,
        flashcardIndex: (state.flashcardIndex + 1) % action.total,
        showAnswer: false,
      };

    case 'PREV_FLASHCARD':
      return {
        ...state,
        flashcardIndex: (state.flashcardIndex - 1 + action.total) % action.total,
        showAnswer: false,
      };

    case 'TOGGLE_ANSWER':
      return { ...state, showAnswer: !state.showAnswer };

    case 'SET_STATION':
      return { ...state, currentStation: action.station };

    case 'SET_STRENGTH':
      return {
        ...state,
        currentStrength: state.currentStrength === action.strength ? null : action.strength,
      };

    case 'SET_SITUATION_CATEGORY':
      return { ...state, situationCategory: action.category };

    default:
      return state;
  }
};
