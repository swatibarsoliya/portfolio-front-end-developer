import { motion } from "framer-motion";

type ProjectCardProps = {
  title: string;
  description: string;
  image: string;
  link: string;
};

export default function ProjectCard({ title, description, image, link }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="border rounded-lg overflow-hidden shadow-lg"
    >
      <img src={image} alt={title} width={400} height={200} className="w-full h-auto" />
      <div className="p-4">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-gray-600">{description}</p>
        <a href={link} target="_blank" className="text-blue-500 mt-2 inline-block">
          View Project
        </a>
      </div>
    </motion.div>
  );
}
