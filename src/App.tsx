function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Quality workspace</p>
          <h1>Test Management</h1>
        </div>
        <div className="summary-pill" aria-label="Total tests">
          0 tests
        </div>
      </header>

      <main className="app-main" aria-labelledby="tests-heading">
        <section className="table-section">
          <div className="section-heading">
            <div>
              <h2 id="tests-heading">Tests</h2>
              <p>0 visible</p>
            </div>
          </div>

          <div className="empty-state">
            <h3>No tests yet</h3>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
