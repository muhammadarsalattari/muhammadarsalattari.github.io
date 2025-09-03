import styled from "styled-components";

const Foot = styled.footer`
  padding: 1rem;
  text-align: center;
  background: ${({ theme }) => theme.card};
`;

export default function Footer() {
  return (
    <Foot>
      <p>© {new Date().getFullYear()} Muhammad Arsal | Built with React & styled-components</p>
    </Foot>
  );
}
