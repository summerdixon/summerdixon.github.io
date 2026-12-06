import { Box, Chip, Divider, Typography } from '@mui/material';

const programmingLanguages = ["Python", "C", "C++", "Java", "JavaScript", "TypeScript", "Rust", "Verilog", "SQL"];
const networkingObservability = ["BGP", "TCP/IP", "UDP", "Prometheus", "PeeringDB", "TLS/Caddy", "Grafana"];
const cloudDevOps = ["Docker", "Kubernetes", "Dagger", "Jenkins", "Azure", "Git/GitHub", "Linux/Unix"];
const frameworksAPIs = ["React", "Node.js", "FastAPI", "Flask", "Vite", "Three.js", "MUI", "GraphQL"];
const databasesStorage = ["PostgreSQL", "SQLite", "MySQL", "MongoDB", "Supabase"];
const aiMl = ["PyTorch", "TensorFlow", "Hugging Face", "Pandas", "NumPy", "Stable Diffusion", "RAG"];
const toolsMethodologies = ["Jira", "Figma", "Agile/Scrum"];

export default function Skills() {
    return (
        <Box className="contentContainer">
            <Typography className="heading">Skills</Typography>
            <Typography className="headingSecondary">Programming Languages</Typography>
            <Box className="chipGroup">
                {programmingLanguages.map((item) => (
                    <Chip label={item} className="chip"/>
                ))}
            </Box>
            <Divider/>
            <Typography className="headingSecondary">Networking & Observability</Typography>
            <Box className="chipGroup">
                {networkingObservability.map((item) => (
                    <Chip label={item} className="chip"/>
                ))}
            </Box>
            <Divider/>
            <Typography className="headingSecondary">Cloud & DevOps</Typography>
            <Box className="chipGroup">
                {cloudDevOps.map((item) => (
                    <Chip label={item} className="chip"/>
                ))}
            </Box>
            <Divider/>
            <Typography className="headingSecondary">Frameworks & APIs</Typography>
            <Box className="chipGroup">
                {frameworksAPIs.map((item) => (
                    <Chip label={item} className="chip"/>
                ))}
            </Box>
            <Divider/>
            <Typography className="headingSecondary">Databases & Storage</Typography>
            <Box className="chipGroup">
                {databasesStorage.map((item) => (
                    <Chip label={item} className="chip"/>
                ))}
            </Box>
            <Divider/>
            <Typography className="headingSecondary">AI/ML</Typography>
            <Box className="chipGroup">
                {aiMl.map((item) => (
                    <Chip label={item} className="chip"/>
                ))}
            </Box>
        </Box>
    );
}