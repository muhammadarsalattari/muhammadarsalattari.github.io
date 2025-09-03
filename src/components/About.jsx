import styled from "styled-components";

const Section = styled.section`
  width: 100%;
  min-height: 100vh;  
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 4rem 2rem;
  text-align: center;
`;

export default function About() {
  return (
    <Section id="about">
      <h2>About Me</h2>
      <p>
        I’m a passionate developer with experience in full-stack web development
        and GIS applications. Skilled in React, Node.js, MongoDB, and Python.
        I love solving real-world problems through code.
      </p>
    </Section>
  );
}
