import useTheme from './hooks/useTheme';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{ padding: 'var(--spacing-lg)' }}>
      <h1>DionisOS</h1>

      <p>Current theme: {theme}</p>

      <button
        type="button"
        onClick={toggleTheme}
        style={{
          marginTop: 'var(--spacing-md)',
          padding: 'var(--spacing-sm) var(--spacing-md)',
          backgroundColor: 'var(--color-accent)',
          color: 'var(--color-accent-text)',
          border: 'none',
          borderRadius: 'var(--radius-md)'
        }}
      >
        Switch to {theme === 'light' ? 'dark' : 'light'} mode
      </button>
    </div>
  );
}

export default App;