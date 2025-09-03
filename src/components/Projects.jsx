import styled from "styled-components";

const Section = styled.section`
  width: 100%;
  min-height: 100vh;  
  padding: 4rem 2rem;
  text-align: center;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); 
  gap: 2rem;
  width: 100%;
  max-width: 1200px;
  margin: auto;
`;

const Card = styled.div`
  background: ${({ theme }) => theme.card};
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
`;

export default function Projects() {
  const projects = [
    { title: "CRUD App (University Management)", desc: "Full-stack MERN project" },
    { title: "GIS Road Network Analysis", desc: "Shortest path & mapping with Leaflet" },
    { title: "Dockerized Portfolio", desc: "Containerized React app" },
    { title: "Akinator Game (Python)", desc: "Fun project using akinator.py" }
  ];

  return (
    <Section id="projects">
      <h2>Projects</h2>
      <Grid>
        {projects.map((p, i) => (
          <Card key={i}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
            <a href="#">View</a>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
