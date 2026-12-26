import { useState, useMemo, useCallback, useReducer } from 'react';
import { processVocabulary, getCategorizedVocabulary, searchVocabulary } from '../data/vocabulary';

// ═══════════════════════════════════════════════════════════════════════════════
// PALACE REDUCER — Complex state management for the Memory Palace
// ═══════════════════════════════════════════════════════════════════════════════

const initialPalaceState = {
  selectedWords: [],
  expandedCategories: {},
  flashcardIndex: 0,
  showAnswer: false,
  currentStation: null,
  currentStrength: null,
  situationCategory: 'sa',
};

const palaceReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_WORD':
      const exists = state.selectedWords.find((x) => x.r === action.word.r);
      return {
        ...state,
        selectedWords: exists
          ? state.selectedWords.filter((x) => x.r !== action.word.r)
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

// ═══════════════════════════════════════════════════════════════════════════════
// CUSTOM HOOKS
// ═══════════════════════════════════════════════════════════════════════════════

/**
 * useVocabulary — Manages vocabulary data with memoized filtering and categorization
 */
export const useVocabulary = () => {
  const vocabulary = useMemo(() => processVocabulary(), []);
  const categories = useMemo(() => getCategorizedVocabulary(vocabulary), [vocabulary]);

  const search = useCallback(
    (query) => (query ? searchVocabulary(vocabulary, query) : vocabulary),
    [vocabulary]
  );

  return {
    vocabulary,
    categories,
    search,
    count: vocabulary.length,
  };
};

/**
 * usePalaceState — Complex state management using useReducer
 */
export const usePalaceState = () => {
  const [state, dispatch] = useReducer(palaceReducer, initialPalaceState);

  const actions = useMemo(
    () => ({
      toggleWord: (word) => dispatch({ type: 'TOGGLE_WORD', word }),
      clearSelected: () => dispatch({ type: 'CLEAR_SELECTED' }),
      removeLastWord: () => dispatch({ type: 'REMOVE_LAST_WORD' }),
      addWord: (word) => dispatch({ type: 'ADD_WORD', word }),
      toggleCategory: (category) => dispatch({ type: 'TOGGLE_CATEGORY', category }),
      setFlashcardIndex: (index) => dispatch({ type: 'SET_FLASHCARD_INDEX', index }),
      nextFlashcard: (total) => dispatch({ type: 'NEXT_FLASHCARD', total }),
      prevFlashcard: (total) => dispatch({ type: 'PREV_FLASHCARD', total }),
      toggleAnswer: () => dispatch({ type: 'TOGGLE_ANSWER' }),
      setStation: (station) => dispatch({ type: 'SET_STATION', station }),
      setStrength: (strength) => dispatch({ type: 'SET_STRENGTH', strength }),
      setSituationCategory: (category) => dispatch({ type: 'SET_SITUATION_CATEGORY', category }),
    }),
    []
  );

  return { state, actions };
};

/**
 * useNavigation — Tab navigation state
 */
export const useNavigation = (initialTab = 'unity') => {
  const [currentTab, setCurrentTab] = useState(initialTab);

  const navigate = useCallback((tab) => {
    setCurrentTab(tab);
  }, []);

  return { currentTab, navigate };
};

/**
 * useSearch — Search state with debounced filtering
 */
export const useSearch = () => {
  const [query, setQuery] = useState('');

  const updateQuery = useCallback((value) => {
    setQuery(value);
  }, []);

  const clearQuery = useCallback(() => {
    setQuery('');
  }, []);

  return { query, updateQuery, clearQuery };
};

/**
 * useSettings — UI settings state
 */
export const useSettings = () => {
  const [showTranslations, setShowTranslations] = useState(true);

  const toggleTranslations = useCallback(() => {
    setShowTranslations((prev) => !prev);
  }, []);

  return { showTranslations, toggleTranslations, setShowTranslations };
};

/**
 * useCharacterFilter — Character filtering by novel
 */
export const useCharacterFilter = (initialNovel = 'roadside_picnic') => {
  const [currentNovel, setCurrentNovel] = useState(initialNovel);

  const selectNovel = useCallback((novel) => {
    setCurrentNovel(novel);
  }, []);

  return { currentNovel, selectNovel };
};

/**
 * usePalace — Combined hook for the entire palace application
 */
export const usePalace = () => {
  const vocabulary = useVocabulary();
  const { state: palaceState, actions: palaceActions } = usePalaceState();
  const navigation = useNavigation();
  const search = useSearch();
  const settings = useSettings();
  const characterFilter = useCharacterFilter();

  const filteredVocabulary = useMemo(
    () => vocabulary.search(search.query),
    [vocabulary, search.query]
  );

  const isWordSelected = useCallback(
    (word) => palaceState.selectedWords.some((x) => x.r === word.r),
    [palaceState.selectedWords]
  );

  return {
    vocabulary: vocabulary.vocabulary,
    categories: vocabulary.categories,
    filteredVocabulary,
    wordCount: vocabulary.count,

    selectedWords: palaceState.selectedWords,
    expandedCategories: palaceState.expandedCategories,
    flashcardIndex: palaceState.flashcardIndex,
    showAnswer: palaceState.showAnswer,
    currentStation: palaceState.currentStation,
    currentStrength: palaceState.currentStrength,
    situationCategory: palaceState.situationCategory,

    currentTab: navigation.currentTab,
    navigate: navigation.navigate,

    searchQuery: search.query,
    updateSearch: search.updateQuery,
    clearSearch: search.clearQuery,

    showTranslations: settings.showTranslations,
    toggleTranslations: settings.toggleTranslations,
    setShowTranslations: settings.setShowTranslations,

    currentNovel: characterFilter.currentNovel,
    selectNovel: characterFilter.selectNovel,

    isWordSelected,
    ...palaceActions,
  };
};

export default usePalace;
