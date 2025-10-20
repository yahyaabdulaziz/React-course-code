function MyFirstComponent() {
  const x = 10;
  const person = {
    name: "John",
    age: 30,
  };

  const hStyle = {
    color: "red",
    backgroundColor: "yellow",
    fontSize: "20px",
  };
  return (
    <div>
      <h1 style={hStyle}>Hello from MyFirstComponent</h1>
      <h2>Hello {person.name}</h2>
      <h2>Hello {person.age}</h2>
      <button onClick={() => sayHello}>Click Me</button>
    </div>
  );
}

function sayHello() {
  alert("Hello Sir");
}

export default MyFirstComponent;
