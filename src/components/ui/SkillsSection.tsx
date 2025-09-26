export default function SkillsSection() {
    const skills = ["React", "Next.js", "TypeScript", "Tailwind CSS", "JavaScript", "HTML5", "CSS3", "Git/GitHub"];
    return (
      <section className="p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">My Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill, i) => (
            <span key={i} className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-semibold">
              {skill}
            </span>
          ))}
        </div>
      </section>
    );
  }
  