import { motion } from "framer-motion";
import styled from "styled-components";

const Section = styled.section`
  width: 100%;
  min-height: 100vh;  
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 2rem;
`;

const Button = styled.a`
  margin-top: 2rem;
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: ${({ theme }) => theme.accent};
  color: #fff;
  border-radius: 8px;
  font-weight: bold;
`;

export default function Hero() {
  return (
    <Section id="hero">
      <motion.h1 initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
        Hi, I’m <span style={{ color: "#1e90ff" }}>Muhammad Arsal</span> 👋
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        Full-Stack Developer | GIS Enthusiast | Problem Solver
      </motion.p>
      <Button href="#projects">View My Work</Button>
    </Section>
  );
}
