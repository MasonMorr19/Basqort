import React from 'react';
import { usePalace } from '../hooks/usePalace';
import { wordIdentity } from '../hooks/palaceState.js';
import {
  C,
  s,
  UNITY,
  BARZAKH,
  STATIONS,
  PEGS,
  QUOTES,
  MAJOR_SYSTEM,
  CATEGORY_LABELS,
  TABS,
  SITUATION_TABS,
} from '../data/constants';
import { CHARACTERS, getNovelKeys } from '../data/characters';
import { SOUL_WORDS, getStrengthKeys } from '../data/soulWords';

// ═══════════════════════════════════════════════════════════════════════════════
// РУССКИЙ ДВОРЕЦ ПАМЯТИ v8 — THE BARZAKH EDITION
// Method of Loci × Ibn Arabi's Mundus Imaginalis × Strugatsky Worlds
// ═══════════════════════════════════════════════════════════════════════════════

const styles = {
  bg: {
    minHeight: '100vh',
    background: `radial-gradient(ellipse at top, ${C.abyss} 0%, ${C.zero} 50%, ${C.blood}30 100%)`,
    color: C.parchment,
    fontFamily: "'Palatino', 'Georgia', serif",
  },
  header: {
    background: `linear-gradient(90deg, ${C.zero} 0%, ${C.barzakh} 50%, ${C.zero} 100%)`,
    padding: '20px',
    textAlign: 'center',
    borderBottom: `2px solid ${C.gold}`,
  },
  tabs: {
    ...s.flex('center', 'center', 4),
    ...s.pad(10),
    background: C.zero,
    borderBottom: `1px solid ${C.tomb}`,
    overflowX: 'auto',
  },
  container: {
    ...s.pad(16),
    maxWidth: '900px',
    margin: '0 auto',
  },
  card: {
    ...s.bg(C.shadow, 0.9),
    ...s.bdr(C.tomb, 1, 10),
    ...s.pad(16),
    ...s.shadow(0, 4, 20, 'rgba(0,0,0,0.5)'),
    marginBottom: '14px',
  },
  ruText: { ...s.txt(20, C.candle, 'bold') },
  enText: { ...s.txt(13, C.fog, 'normal') },
  footer: {
    textAlign: 'center',
    ...s.pad(24),
    borderTop: `2px solid ${C.blood}`,
    marginTop: '30px',
    background: C.zero,
  },
};

const TabButton = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    style={{
      ...s.pad(8),
      ...s.txt(11, active ? C.zero : C.bone, active ? 'bold' : 'normal'),
      ...s.bdr(active ? C.gold : C.tomb, 2, 6),
      background: active ? C.gold : 'transparent',
      cursor: 'pointer',
      whiteSpace: 'nowrap',
    }}
  >
    {children}
  </button>
);

const WordButton = ({ word, selected, onClick, showTranslation }) => (
  <button
    onClick={onClick}
    style={{
      ...s.pad(8),
      margin: '4px',
      ...s.txt(16, selected ? '#fff' : C.parchment, 'bold'),
      ...s.bdr(selected ? C.violet : C.tomb, 2, 8),
      background: selected ? C.purple : 'transparent',
      cursor: 'pointer',
    }}
  >
    <span style={styles.ruText}>{word.r}</span>
    {showTranslation && (
      <span style={{ ...styles.enText, display: 'block' }}>{word.e}</span>
    )}
  </button>
);

// ═══════════════════════════════════════════════════════════════════════════════
// TAB COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════════

const UnityTab = () => (
  <>
    <div
      style={{
        ...styles.card,
        textAlign: 'center',
        borderColor: C.gold,
        background: `linear-gradient(135deg, ${C.barzakh} 0%, ${C.imaginal} 100%)`,
      }}
    >
      <div style={{ ...s.txt(60, C.gold, 'bold'), marginBottom: '16px' }}>١ ٠</div>
      <h2 style={{ ...s.txt(22, C.gold, 'bold'), margin: '0 0 16px' }}>
        The Unity of Being
      </h2>
      <p
        style={{
          ...s.txt(14, C.parchment, 'normal'),
          lineHeight: 1.8,
          maxWidth: '600px',
          margin: '0 auto',
        }}
      >
        {UNITY.one.concept}
      </p>
    </div>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '14px',
      }}
    >
      <div style={{ ...styles.card, borderLeft: `4px solid ${C.one}` }}>
        <h3 style={{ ...s.txt(18, C.gold, 'bold'), margin: '0 0 8px' }}>
          ١ ONE — {UNITY.one.arabic}
        </h3>
        <p style={{ ...s.txt(13, C.parchment, 'normal'), lineHeight: 1.7 }}>
          {UNITY.one.principle}
        </p>
      </div>
      <div style={{ ...styles.card, borderLeft: `4px solid ${C.zero}` }}>
        <h3 style={{ ...s.txt(18, C.gold, 'bold'), margin: '0 0 8px' }}>
          ٠ ZERO — {UNITY.zero.arabic}
        </h3>
        <p style={{ ...s.txt(13, C.parchment, 'normal'), lineHeight: 1.7 }}>
          {UNITY.zero.principle}
        </p>
      </div>
    </div>

    <div style={{ ...styles.card, borderColor: C.violet }}>
      <h3 style={{ ...s.txt(18, C.violet, 'bold'), margin: '0 0 12px' }}>
        البرزخ BARZAKH — {UNITY.barzakh.arabic}
      </h3>
      <p style={{ ...s.txt(14, C.parchment, 'normal'), lineHeight: 1.8 }}>
        {BARZAKH.concept}
      </p>
      <p
        style={{
          ...s.txt(12, C.amber, 'normal'),
          marginTop: '12px',
          fontStyle: 'italic',
        }}
      >
        {BARZAKH.arabic}
      </p>
    </div>
  </>
);

const PalaceTab = ({ stations, currentStation, setStation, quote }) => (
  <>
    <div style={{ ...styles.card, textAlign: 'center', borderColor: C.gold }}>
      <h2 style={{ ...s.txt(20, C.gold, 'bold'), margin: '0 0 12px' }}>
        🏚️ The Strugatsky Memory Palace
      </h2>
      <p style={styles.enText}>
        Nine stations from the novels of Arkady and Boris Strugatsky
      </p>
    </div>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
        gap: '10px',
        marginBottom: '16px',
      }}
    >
      {stations.map((st) => (
        <div
          key={st.id}
          onClick={() => setStation(currentStation === st.id ? null : st.id)}
          style={{
            ...styles.card,
            textAlign: 'center',
            cursor: 'pointer',
            borderColor: currentStation === st.id ? st.c : C.tomb,
            background:
              currentStation === st.id ? `${st.c}20` : styles.card.background,
          }}
        >
          <span style={{ fontSize: '32px' }}>{st.i}</span>
          <p style={{ ...styles.ruText, fontSize: '16px', margin: '8px 0 4px' }}>
            {st.n}
          </p>
          <p style={{ ...styles.enText, margin: 0 }}>{st.e}</p>
        </div>
      ))}
    </div>

    {currentStation !== null && (
      <div
        style={{
          ...styles.card,
          borderColor: stations[currentStation]?.c,
          borderLeftWidth: '4px',
        }}
      >
        <h3 style={{ ...s.txt(18, C.gold, 'bold'), margin: '0 0 8px' }}>
          {stations[currentStation]?.i} {stations[currentStation]?.n} —{' '}
          {stations[currentStation]?.e}
        </h3>
        <p style={{ ...styles.enText, marginBottom: '8px' }}>
          From: {stations[currentStation]?.novel}
        </p>
        <div style={{ ...s.flex('flex-start', 'center', 8) }}>
          {stations[currentStation]?.k.map((keyword) => (
            <span
              key={keyword}
              style={{
                ...s.pad(6),
                ...s.bg(C.tomb),
                ...s.bdr(C.tomb, 0, 4),
                ...s.txt(11, C.fog, 'normal'),
              }}
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>
    )}

    <div
      style={{
        ...styles.card,
        borderLeft: `3px solid ${C.crimson}`,
        marginTop: '14px',
      }}
    >
      <p
        style={{
          margin: 0,
          ...s.txt(16, C.candle, 'normal'),
          fontStyle: 'italic',
        }}
      >
        «{quote?.r}»
      </p>
      <p style={{ margin: '8px 0', ...styles.enText }}>"{quote?.e}"</p>
      <p style={{ margin: 0, ...s.txt(11, C.fog, 'normal') }}>— {quote?.s}</p>
    </div>
  </>
);

const CharactersTab = ({ currentNovel, selectNovel }) => {
  const novelKeys = getNovelKeys();
  const novel = CHARACTERS[currentNovel];

  return (
    <>
      <div style={{ ...styles.card, textAlign: 'center', borderColor: C.gold }}>
        <h2 style={{ ...s.txt(20, C.gold, 'bold'), margin: '0 0 12px' }}>
          👤 Dramatis Personae
        </h2>
        <p style={styles.enText}>Characters from the Strugatsky Universe</p>
      </div>

      <div
        style={{
          ...s.flex('center', 'center', 8),
          marginBottom: '16px',
          flexWrap: 'wrap',
        }}
      >
        {novelKeys.map((key) => (
          <button
            key={key}
            onClick={() => selectNovel(key)}
            style={{
              ...s.pad(10),
              ...s.txt(11, currentNovel === key ? C.zero : C.bone, 'bold'),
              ...s.bdr(currentNovel === key ? C.gold : C.tomb, 2, 6),
              background: currentNovel === key ? C.gold : 'transparent',
              cursor: 'pointer',
            }}
          >
            {CHARACTERS[key].novel.split('/')[0].trim()}
          </button>
        ))}
      </div>

      {novel && (
        <>
          <div style={{ ...styles.card, borderColor: C.violet }}>
            <h3 style={{ ...s.txt(18, C.gold, 'bold'), margin: '0 0 8px' }}>
              {novel.novel}
            </h3>
            <p style={{ ...styles.enText, margin: '0 0 8px' }}>
              {novel.year} — {novel.setting}
            </p>
            <div
              style={{
                ...s.bg(C.void, 0.5),
                ...s.pad(12),
                borderRadius: '8px',
                marginTop: '12px',
              }}
            >
              <p style={{ margin: 0, ...s.txt(14, C.amber, 'bold') }}>
                {novel.artifact}
              </p>
              <p
                style={{
                  margin: '8px 0 0',
                  ...s.txt(13, C.candle, 'normal'),
                  fontStyle: 'italic',
                }}
              >
                «{novel.motto.ru}»
              </p>
              <p style={{ margin: '4px 0 0', ...styles.enText }}>
                "{novel.motto.en}"
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '10px' }}>
            {novel.dramatis.map((char, i) => (
              <div
                key={i}
                style={{
                  ...styles.card,
                  borderLeft: `3px solid ${C.violet}`,
                  padding: '12px 16px',
                }}
              >
                <div style={{ ...s.flex('space-between', 'flex-start', 10) }}>
                  <div>
                    <p style={{ margin: 0, ...styles.ruText, fontSize: '16px' }}>
                      {char.ru}
                    </p>
                    <p style={{ margin: '4px 0', ...styles.enText }}>
                      {char.en}
                    </p>
                  </div>
                  <span
                    style={{
                      ...s.pad(6),
                      ...s.bg(C.purple, 0.3),
                      ...s.bdr(C.violet, 1, 4),
                      ...s.txt(10, C.violet, 'bold'),
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {char.role}
                  </span>
                </div>
                <p
                  style={{
                    margin: '8px 0 0',
                    ...s.txt(12, C.fog, 'normal'),
                    fontStyle: 'italic',
                  }}
                >
                  {char.desc}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
};

const WordsTab = ({
  vocabulary,
  categories,
  filteredVocabulary,
  searchQuery,
  updateSearch,
  showTranslations,
  setShowTranslations,
  selectedWords,
  isWordSelected,
  toggleWord,
  expandedCategories,
  toggleCategory,
}) => {
  const situationCategories = ['sa', 'sr', 'sd', 'ss', 'se', 'st', 'sh', 'so'];

  return (
    <>
      <div style={{ ...styles.card, borderColor: C.gold }}>
        <h2 style={{ ...s.txt(20, C.gold, 'bold'), margin: '0 0 12px' }}>
          📖 Lexicon ({vocabulary.length})
        </h2>
        <input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => updateSearch(e.target.value)}
          style={{
            width: '100%',
            boxSizing: 'border-box',
            ...s.pad(12),
            ...s.txt(15, C.parchment, 'normal'),
            ...s.bg(C.void),
            ...s.bdr(C.tomb, 1, 8),
          }}
        />
        <label
          style={{
            ...s.txt(12, C.fog, 'normal'),
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginTop: '10px',
            cursor: 'pointer',
          }}
        >
          <input
            type="checkbox"
            checked={showTranslations}
            onChange={(e) => setShowTranslations(e.target.checked)}
          />
          Show translations
        </label>
      </div>

      {selectedWords.length > 0 && (
        <div
          style={{
            ...styles.card,
            borderColor: C.violet,
            background: `${C.purple}20`,
          }}
        >
          <h3 style={{ ...s.txt(14, C.violet, 'bold'), margin: '0 0 8px' }}>
            Selected ({selectedWords.length})
          </h3>
          <p style={{ ...styles.ruText, marginTop: '8px' }}>
            {selectedWords.map((w) => w.r).join(' ')}
          </p>
          <p style={styles.enText}>{selectedWords.map((w) => w.e).join(' ')}</p>
        </div>
      )}

      {searchQuery ? (
        <div style={styles.card}>
          <h3 style={{ ...s.txt(14, C.gold, 'bold'), margin: '0 0 10px' }}>
            Found ({filteredVocabulary.length})
          </h3>
          <div style={s.flex('flex-start', 'center', 0)}>
            {filteredVocabulary.slice(0, 100).map((w) => (
              <WordButton
                key={w.id}
                word={w}
                selected={isWordSelected(w)}
                onClick={() => toggleWord(w)}
                showTranslation={showTranslations}
              />
            ))}
          </div>
        </div>
      ) : (
        Object.entries(categories)
          .filter(([c]) => !situationCategories.includes(c))
          .map(([c, ws]) => (
            <div key={c} style={styles.card}>
              <div
                onClick={() => toggleCategory(c)}
                style={{ ...s.flex('space-between', 'center', 0), cursor: 'pointer' }}
              >
                <h3 style={{ ...s.txt(16, C.gold, 'bold'), margin: 0 }}>
                  {CATEGORY_LABELS[c]} ({ws.length})
                </h3>
                <span style={{ ...s.txt(20, C.fog, 'normal') }}>
                  {expandedCategories[c] ? '▼' : '▶'}
                </span>
              </div>
              {!expandedCategories[c] && (
                <div style={{ ...s.flex('flex-start', 'center', 0), marginTop: '10px' }}>
                  {ws.slice(0, 8).map((w) => (
                    <WordButton
                      key={w.id}
                      word={w}
                      selected={isWordSelected(w)}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWord(w);
                      }}
                      showTranslation={false}
                    />
                  ))}
                  <span style={{ ...s.txt(12, C.fog, 'normal'), ...s.pad(10) }}>
                    ...▶
                  </span>
                </div>
              )}
              {expandedCategories[c] && (
                <div style={{ ...s.flex('flex-start', 'center', 0), marginTop: '10px' }}>
                  {ws.map((w) => (
                    <WordButton
                      key={w.id}
                      word={w}
                      selected={isWordSelected(w)}
                      onClick={() => toggleWord(w)}
                      showTranslation={showTranslations}
                    />
                  ))}
                </div>
              )}
            </div>
          ))
      )}
    </>
  );
};

const SituationsTab = ({ categories, situationCategory, setSituationCategory, toggleWord, selectedWords }) => (
  <>
    <div style={{ ...styles.card, textAlign: 'center', borderColor: C.gold }}>
      <h2 style={{ ...s.txt(20, C.gold, 'bold'), margin: '0 0 12px' }}>
        🗣️ Situational Phrases
      </h2>
      <p style={styles.enText}>Real-world scenarios where you'll need Russian</p>
      <div
        style={{ ...s.flex('center', 'center', 8), marginTop: '12px', flexWrap: 'wrap' }}
      >
        {SITUATION_TABS.map(([k, l]) => (
          <button
            key={k}
            onClick={() => setSituationCategory(k)}
            style={{
              ...s.pad(10),
              ...s.txt(12, situationCategory === k ? C.zero : C.bone, 'bold'),
              ...s.bdr(situationCategory === k ? C.gold : C.tomb, 2, 6),
              background: situationCategory === k ? C.gold : 'transparent',
              cursor: 'pointer',
            }}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
    <div style={styles.card}>
      <h3 style={{ ...s.txt(16, C.gold, 'bold'), margin: '0 0 14px' }}>
        {CATEGORY_LABELS[situationCategory]} ({categories[situationCategory]?.length || 0} phrases)
      </h3>
      <div style={{ display: 'grid', gap: '8px' }}>
        {(categories[situationCategory] || []).map((w) => (
          <div
            key={w.id}
            onClick={() => toggleWord(w)}
            style={{
              ...s.bg(C.void, 0.4),
              ...s.pad(12),
              borderRadius: '8px',
              cursor: 'pointer',
              borderLeft: `3px solid ${selectedWords.some((x) => wordIdentity(x) === wordIdentity(w)) ? C.violet : C.tomb}`,
            }}
          >
            <p style={{ margin: 0, ...styles.ruText, fontSize: '18px' }}>{w.r}</p>
            <p style={{ margin: '4px 0 0', ...styles.enText }}>{w.e}</p>
          </div>
        ))}
      </div>
    </div>
  </>
);

const PegsTab = ({ showTranslations }) => (
  <>
    <div style={{ ...styles.card, textAlign: 'center', borderColor: C.gold }}>
      <h2 style={{ ...s.txt(20, C.gold, 'bold'), margin: '0 0 8px' }}>🔢 Number Pegs</h2>
      <p style={styles.enText}>From Zero (العدم) to Nine (completion)</p>
    </div>
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: '10px',
      }}
    >
      {PEGS.map((p) => (
        <div key={p.n} style={{ ...styles.card, ...s.flex('flex-start', 'center', 10) }}>
          <span style={{ fontSize: '32px' }}>{p.i}</span>
          <div>
            <p style={{ margin: 0, ...styles.ruText }}>
              {p.n}. {p.r}
            </p>
            <p style={{ margin: '2px 0', ...styles.enText }}>{p.e}</p>
            {showTranslations && (
              <p style={{ margin: '4px 0 0', ...s.txt(10, C.amber, 'normal') }}>{p.m}</p>
            )}
          </div>
        </div>
      ))}
    </div>
    <div style={styles.card}>
      <h3 style={{ ...s.txt(16, C.gold, 'bold'), margin: '0 0 10px' }}>Major System</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <tbody>
          {MAJOR_SYSTEM.map(([d, r, e]) => (
            <tr key={d} style={{ borderBottom: `1px solid ${C.tomb}` }}>
              <td style={{ ...s.pad(8), ...s.txt(20, C.gold, 'bold'), textAlign: 'center' }}>
                {d}
              </td>
              <td style={{ ...s.pad(8), ...styles.ruText }}>{r}</td>
              <td style={{ ...s.pad(8), ...styles.enText }}>{e}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </>
);

const BuilderTab = ({ selectedWords, clearSelected, removeLastWord, addWord, categories }) => (
  <>
    <div style={{ ...styles.card, borderColor: C.violet }}>
      <h3 style={{ ...s.txt(16, C.violet, 'bold'), margin: '0 0 12px' }}>
        ✍️ Sentence Builder
      </h3>
      <div
        style={{
          ...s.bg(C.void, 0.5),
          ...s.pad(16),
          borderRadius: '8px',
          minHeight: '60px',
        }}
      >
        {selectedWords.length === 0 ? (
          <p style={styles.enText}>Select words from any tab to build sentences.</p>
        ) : (
          <>
            <p style={{ ...styles.ruText, fontSize: '22px', margin: '0 0 8px' }}>
              {selectedWords.map((w) => w.r).join(' ')}
            </p>
            <p style={styles.enText}>{selectedWords.map((w) => w.e).join(' ')}</p>
          </>
        )}
      </div>
      <div style={{ ...s.flex('flex-start', 'center', 10), marginTop: '12px' }}>
        <button
          onClick={clearSelected}
          style={{
            ...s.pad(10),
            ...s.bg(C.crimson),
            ...s.bdr(C.crimson, 0, 6),
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          Clear
        </button>
        <button
          onClick={removeLastWord}
          style={{
            ...s.pad(10),
            ...s.bg(C.tomb),
            ...s.bdr(C.tomb, 0, 6),
            color: C.parchment,
            cursor: 'pointer',
          }}
        >
          ← Remove
        </button>
      </div>
    </div>
    <div style={styles.card}>
      <h4 style={{ ...s.txt(14, C.gold, 'bold'), margin: '0 0 10px' }}>Quick Pronouns</h4>
      <div style={s.flex('flex-start', 'center', 0)}>
        {['я', 'ты', 'он', 'она', 'мы', 'вы', 'они', 'это', 'кто', 'что'].map((w, i) => (
          <button
            key={i}
            onClick={() => addWord({ id: `quick-pronoun:${w}`, r: w, e: '', cat: 'quick' })}
            style={{
              ...s.pad(8),
              margin: '4px',
              ...s.txt(16, C.parchment, 'bold'),
              ...s.bdr(C.tomb, 2, 8),
              background: 'transparent',
              cursor: 'pointer',
            }}
          >
            <span style={styles.ruText}>{w}</span>
          </button>
        ))}
      </div>
    </div>
    <div style={styles.card}>
      <h4 style={{ ...s.txt(14, C.gold, 'bold'), margin: '0 0 10px' }}>Quick Verbs</h4>
      <div style={s.flex('flex-start', 'center', 0)}>
        {categories.v?.slice(0, 16).map((w) => (
          <button
            key={w.id}
            onClick={() => addWord(w)}
            style={{
              ...s.pad(8),
              margin: '4px',
              ...s.txt(16, C.parchment, 'bold'),
              ...s.bdr(C.tomb, 2, 8),
              background: 'transparent',
              cursor: 'pointer',
            }}
          >
            <span style={styles.ruText}>{w.r}</span>
          </button>
        ))}
      </div>
    </div>
  </>
);

const SoulTab = ({ currentStrength, setStrength, toggleWord, selectedWords }) => (
  <>
    <div style={{ ...styles.card, textAlign: 'center', borderColor: C.violet }}>
      <h2 style={{ ...s.txt(20, C.violet, 'bold'), margin: '0 0 8px' }}>🌙 Soul Cartography</h2>
      <p style={styles.enText}>Reflective vocabulary — five general study themes</p>
    </div>
    {getStrengthKeys().map((key) => {
      const str = SOUL_WORDS[key];
      return (
        <div key={key} style={{ ...styles.card, borderLeft: `3px solid ${C.violet}` }}>
          <div onClick={() => setStrength(key)} style={{ cursor: 'pointer' }}>
            <h3 style={{ ...s.txt(16, C.candle, 'bold'), margin: '0 0 4px' }}>{str.name}</h3>
            <p style={{ ...s.txt(12, C.fog, 'normal'), margin: 0 }}>{str.en} — {str.essence}</p>
          </div>
          {currentStrength === key && (
            <>
              <div style={{ ...s.flex('flex-start', 'center', 0), marginTop: '12px' }}>
                {str.words.map(([r, e], i) => {
                  const word = { id: `soul:${key}:${i}`, r, e, cat: 'soul' };
                  const selected = selectedWords.some((x) => wordIdentity(x) === wordIdentity(word));
                  return (
                  <button
                    key={word.id}
                    onClick={() => toggleWord(word)}
                    style={{
                      ...s.pad(8),
                      margin: '4px',
                      ...s.txt(14, selected ? '#fff' : C.parchment, 'bold'),
                      ...s.bdr(selected ? C.violet : C.tomb, 2, 8),
                      background: selected ? C.purple : 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ ...styles.ruText, fontSize: '14px' }}>{r}</span>
                    <span style={{ ...styles.enText, display: 'block' }}>{e}</span>
                  </button>
                  );
                })}
              </div>
              <p
                style={{
                  margin: '12px 0 0',
                  ...s.txt(12, C.amber, 'normal'),
                  fontStyle: 'italic',
                  borderTop: `1px solid ${C.tomb}`,
                  paddingTop: '12px',
                }}
              >
                "{str.strugatsky}"
              </p>
            </>
          )}
        </div>
      );
    })}
  </>
);

const QuizTab = ({ vocabulary, flashcardIndex, showAnswer, toggleAnswer, nextFlashcard, prevFlashcard }) => (
  <>
    <div style={{ ...styles.card, textAlign: 'center' }}>
      <h2 style={{ ...s.txt(20, C.gold, 'bold'), margin: '0 0 10px' }}>💀 Flashcard</h2>
      <p style={styles.enText}>
        {flashcardIndex + 1} / {vocabulary.length}
      </p>
    </div>
    <div style={{ ...styles.card, textAlign: 'center', ...s.pad(40) }}>
      <p style={{ ...styles.ruText, fontSize: '40px', margin: '0 0 20px' }}>
        {vocabulary[flashcardIndex]?.r}
      </p>
      {showAnswer && (
        <p style={{ ...s.txt(24, C.parchment, 'normal') }}>
          {vocabulary[flashcardIndex]?.e}
        </p>
      )}
      <div style={{ ...s.flex('center', 'center', 14), marginTop: '30px' }}>
        <button
          onClick={() => prevFlashcard(vocabulary.length)}
          style={{
            ...s.pad(14),
            ...s.bg(C.tomb),
            ...s.bdr(C.tomb, 0, 8),
            color: C.parchment,
            cursor: 'pointer',
          }}
        >
          ←
        </button>
        <button
          onClick={toggleAnswer}
          style={{
            ...s.pad(14),
            ...s.bg(C.gold),
            ...s.bdr(C.gold, 0, 8),
            color: C.void,
            cursor: 'pointer',
            minWidth: '100px',
          }}
        >
          {showAnswer ? 'Hide' : 'Reveal'}
        </button>
        <button
          onClick={() => nextFlashcard(vocabulary.length)}
          style={{
            ...s.pad(14),
            ...s.bg(C.tomb),
            ...s.bdr(C.tomb, 0, 8),
            color: C.parchment,
            cursor: 'pointer',
          }}
        >
          →
        </button>
      </div>
    </div>
  </>
);

const PhilosophyTab = () => (
  <>
    <div style={{ ...styles.card, textAlign: 'center', borderColor: C.gold }}>
      <h2 style={{ ...s.txt(20, C.gold, 'bold'), margin: '0 0 8px' }}>🌑 Philosophy</h2>
      <p style={styles.enText}>The Barzakh — Where Memory Becomes Architecture</p>
    </div>
    <div style={styles.card}>
      <h3 style={{ ...s.txt(16, C.candle, 'bold'), margin: '0 0 10px' }}>
        Ibn Arabi's Memory Teaching
      </h3>
      <p style={{ ...s.txt(14, C.parchment, 'normal'), lineHeight: 1.8 }}>
        Ibn Arabi taught that the imagination (الخيال) is not fantasy but a real faculty
        that perceives the البرزخ—the isthmus between the spiritual and physical worlds.
        When you build a memory palace, you are working in this imaginal realm. Each word
        placed in a locus is a تجلي (tajalli)—a self-disclosure of meaning taking form.
      </p>
    </div>
    <div style={styles.card}>
      <h3 style={{ ...s.txt(16, C.candle, 'bold'), margin: '0 0 10px' }}>
        The Strugatsky Connection
      </h3>
      <p style={{ ...s.txt(14, C.parchment, 'normal'), lineHeight: 1.8 }}>
        The Strugatsky brothers wrote of zones, institutes, and cities that exist between
        worlds—neither fully real nor unreal. Their artifacts, like Ibn Arabi's imaginal
        forms, carry meaning that transforms those who encounter them. The Zone is a
        barzakh. The memory palace is a zone.
      </p>
    </div>
    <div style={styles.card}>
      <h3 style={{ ...s.txt(16, C.candle, 'bold'), margin: '0 0 10px' }}>
        The Practice
      </h3>
      <p style={{ ...s.txt(14, C.parchment, 'normal'), lineHeight: 1.8 }}>
        {BARZAKH.practice}
      </p>
      <p
        style={{
          margin: '16px 0 0',
          ...s.txt(14, C.amber, 'normal'),
          fontStyle: 'italic',
        }}
      >
        {BARZAKH.principle}
      </p>
    </div>
  </>
);

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

export default function RussianPalace() {
  const palace = usePalace();
  const currentQuote = QUOTES[palace.currentStation ?? 0];

  return (
    <div style={styles.bg}>
      {/* HEADER */}
      <div style={styles.header}>
        <div style={{ ...s.txt(40, C.gold, 'bold'), marginBottom: '8px' }}>١ ٠</div>
        <h1 style={{ margin: 0, ...s.txt(24, C.gold, 'bold'), letterSpacing: '3px' }}>
          РУССКИЙ ДВОРЕЦ ПАМЯТИ
        </h1>
        <p style={{ margin: '6px 0 0', ...s.txt(12, C.amber, 'normal') }}>
          VERSION 8 — البرزخ — The Barzakh Edition
        </p>
        <p style={{ margin: '4px 0 0', ...s.txt(11, C.fog, 'normal') }}>
          {palace.wordCount} words • Method of Loci × Ibn Arabi × Strugatsky
        </p>
      </div>

      {/* TABS */}
      <div style={styles.tabs}>
        {TABS.map(([id, label]) => (
          <TabButton
            key={id}
            active={palace.currentTab === id}
            onClick={() => palace.navigate(id)}
          >
            {label}
          </TabButton>
        ))}
      </div>

      {/* CONTENT */}
      <div style={styles.container}>
        {palace.currentTab === 'unity' && <UnityTab />}

        {palace.currentTab === 'palace' && (
          <PalaceTab
            stations={STATIONS}
            currentStation={palace.currentStation}
            setStation={palace.setStation}
            quote={currentQuote}
          />
        )}

        {palace.currentTab === 'characters' && (
          <CharactersTab
            currentNovel={palace.currentNovel}
            selectNovel={palace.selectNovel}
          />
        )}

        {palace.currentTab === 'words' && (
          <WordsTab
            vocabulary={palace.vocabulary}
            categories={palace.categories}
            filteredVocabulary={palace.filteredVocabulary}
            searchQuery={palace.searchQuery}
            updateSearch={palace.updateSearch}
            showTranslations={palace.showTranslations}
            setShowTranslations={palace.setShowTranslations}
            selectedWords={palace.selectedWords}
            isWordSelected={palace.isWordSelected}
            toggleWord={palace.toggleWord}
            expandedCategories={palace.expandedCategories}
            toggleCategory={palace.toggleCategory}
          />
        )}

        {palace.currentTab === 'situations' && (
          <SituationsTab
            categories={palace.categories}
            situationCategory={palace.situationCategory}
            setSituationCategory={palace.setSituationCategory}
            toggleWord={palace.toggleWord}
            selectedWords={palace.selectedWords}
          />
        )}

        {palace.currentTab === 'pegs' && (
          <PegsTab showTranslations={palace.showTranslations} />
        )}

        {palace.currentTab === 'builder' && (
          <BuilderTab
            selectedWords={palace.selectedWords}
            clearSelected={palace.clearSelected}
            removeLastWord={palace.removeLastWord}
            addWord={palace.addWord}
            categories={palace.categories}
          />
        )}

        {palace.currentTab === 'soul' && (
          <SoulTab
            currentStrength={palace.currentStrength}
            setStrength={palace.setStrength}
            toggleWord={palace.toggleWord}
            selectedWords={palace.selectedWords}
          />
        )}

        {palace.currentTab === 'quiz' && (
          <QuizTab
            vocabulary={palace.vocabulary}
            flashcardIndex={palace.flashcardIndex}
            showAnswer={palace.showAnswer}
            toggleAnswer={palace.toggleAnswer}
            nextFlashcard={palace.nextFlashcard}
            prevFlashcard={palace.prevFlashcard}
          />
        )}

        {palace.currentTab === 'philosophy' && <PhilosophyTab />}
      </div>

      {/* FOOTER */}
      <div style={styles.footer}>
        <div style={{ ...s.txt(30, C.gold, 'bold'), marginBottom: '8px' }}>١ ٠</div>
        <p style={{ margin: 0, ...s.txt(16, C.candle, 'normal') }}>
          «Счастье для всех, даром!»
        </p>
        <p style={{ margin: '8px 0 0', ...styles.enText }}>All returns to the One</p>
      </div>
    </div>
  );
}
