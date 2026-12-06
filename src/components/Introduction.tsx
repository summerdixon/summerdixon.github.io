import { Box, Typography } from '@mui/material';

const introText = "I'm a 4th-year Computer Science and Engineering student at UCLA focusing on human-centered computing and building intuitive, impactful software systems.\
As a Software Engineering Intern at Fastly, I gained hands-on experience with CDNs, networking, and large-scale distributed systems throughout the process of building the Peering Portal for BGP session requests.\
The summer before that, I worked full-time as a Software Engineering Intern at Cast & Crew, contributing to backend features, frontend redesigns, and internal tooling for large-scale production systems. My technical experience also includes computational imaging research at the Ozcan Lab, where I applied deep learning techniques to virtual histochemical staining and developed a gamified pathology platform. My minors in Digital Humanities and Mathematics complement my engineering work by combining user-centered design with analytical problem-solving.\
As I continue growing as an engineer, I hope to keep building not just software tools but also communities and relationships with those around me!"

export default function Introduction() {
    return (
        <Box className="contentContainer">
            <Typography className="heading">Introduction</Typography>
            <Typography className="body">{introText}</Typography>
        </Box>
    );
}