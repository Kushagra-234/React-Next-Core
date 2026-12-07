function Expensive() {
  console.log("Expensive render");
  return <p>big tree</p>;
}

function Version1() {
  const [x, setX] = useState(0);
  return (
    <div onMouseMove={(e) => setX(e.clientX)}>
      <p>{x}</p>
      <Expensive />
    </div>
  );
}

function Tracker({ children }) {
  const [x, setX] = useState(0);
  return (
    <div onMouseMove={(e) => setX(e.clientX)}>
      <p>{x}</p>
      {children}
    </div>
  );
}

function Version2() {
  return (
    <Tracker>
      <Expensive />
    </Tracker>
  );
}

// component re-renders when state change ,prop change parent re-renders
