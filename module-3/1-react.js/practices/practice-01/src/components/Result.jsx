function Result(props) {
  const { marks } = props;
  if (marks >= 50) {
    return (
      <div>
        <h1 style={{ color: "green" }}>Passed</h1>
        <p>Congratulations for passing the exam</p>
      </div>
    );
  } else {
    return (
      <div>
        <h1 style={{ color: "red" }}>Failed</h1>
        <p>Sorry, Better luck next time</p>
      </div>
    );
  }
}

export default Result;
