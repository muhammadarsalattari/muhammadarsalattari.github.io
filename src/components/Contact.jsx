import styled from "styled-components";

const Section = styled.section`
  width: 100%;
  min-height: 100vh;  
  padding: 4rem 2rem;
  text-align: center;
`;

export default function Contact() {
  return (
    <Section id="contact">
      <h2>Contact Me</h2>
      <p>Email: <a href="mailto:arsal@example.com">arsal@example.com</a></p>
      <p>LinkedIn: <a href="https://linkedin.com/in/yourprofile">My Profile</a></p>
      <p>GitHub: <a href="https://github.com/yourgithub">My GitHub</a></p>
    </Section>
  );
}
