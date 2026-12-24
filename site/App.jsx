// Puts the sections in order. Projects are loaded once here, because Projects and Skills both need the list.
function App() {
  const [projects, setProjects] = React.useState([]);

  React.useEffect(() => {
    let live = true;
    loadProjects().then((list) => { if (live) setProjects(list); });
    return () => { live = false; };
  }, []);
  React.useEffect(() => Motion.reveal(document.body), []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Vontry />
        <Projects projects={projects} />
        <Skills projects={projects} />
        <Experience />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
