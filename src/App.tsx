import './App.css';

function App() {
  return (
    <>
      <div className="min-h-screen bg-background text-foreground p-6">
        {/* Header */}
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 mb-4">
          <h2 className="text-lg font-semibold">Title</h2>
          <p className="text-muted-foreground">Subtitle</p>
        </div>

        {/* Main */}
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 mb-4">
          <p className="text-muted-foreground">Main content</p>
        </div>

        {/* Footer */}
        <div className="rounded-xl border border-border bg-card text-card-foreground p-6 mb-4">
          <p className="text-muted-foreground">Footer</p>
        </div>
      </div>
    </>
  );
}

export default App;
