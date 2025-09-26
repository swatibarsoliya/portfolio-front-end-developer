import ProjectCard from "../ui/ProjectCard";

const projects = [
  {
    title: "E-Commerce Website",
    description: "Responsive e-commerce site built with React and Tailwind CSS",
    image: "/project1.png",
    link: "#",
  },
  {
    title: "Portfolio Website",
    description: "My personal portfolio showcasing UI & front-end skills",
    image: "/project2.png",
    link: "#",
  },
  {
    title: "Admin Dashboard",
    description: "Interactive dashboard with charts and analytics using React",
    image: "/project3.png",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section className="min-h-screen p-8">
      <h2 className="text-3xl font-bold mb-8 text-center">Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
}
