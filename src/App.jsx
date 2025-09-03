import { useState } from "react";
import styled, { ThemeProvider, createGlobalStyle } from "styled-components";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  body, html, #root {
    width: 100%;
    height: 100%;
  }
  body {
    font-family: 'Inter', sans-serif;
    background-color: ${({ theme }) => theme.body};
    color: ${({ theme }) => theme.text};
    transition: all 0.3s ease;
  }
  a {
    color: ${({ theme }) => theme.accent};
    text-decoration: none;
  }
  section {
    width: 100%;
  }
`;

const lightTheme = {
  body: "#ffffff",
  text: "#222",
  accent: "#007bff",
  card: "#f9f9f9"
};

const darkTheme = {
  body: "#121212",
  text: "#f5f5f5",
  accent: "#1e90ff",
  card: "#1e1e1e"
};

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <GlobalStyle />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </motion.div>
    </ThemeProvider>
  );
}
