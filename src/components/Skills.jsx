import styled from "styled-components";

const Section = styled.section`
  width: 100%;
  min-height: 100vh;  
  padding: 4rem 2rem;
  text-align: center;
`;

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
`;

const Badge = styled.span`
  padding: 0.5rem 1rem;
  background: ${({ theme }) => theme.accent};
  color: white;
  border-radius: 8px;
`;

export default function Skills() {
  const skills = [
    "React", "Node.js", "MongoDB", "Express", "Python",
    "Docker", "GIS (GEE, ArcGIS)", "DBMS (MySQL, PostgreSQL)"
  ];

  return (
    <Section id="skills">
      <h2>Skills</h2>
      <Grid>
        {skills.map((s, i) => <Badge key={i}>{s}</Badge>)}
      </Grid>
    </Section>
  );
}
