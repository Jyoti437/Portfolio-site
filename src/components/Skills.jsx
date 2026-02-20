const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-white scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4">

        {/* Heading */}
        <p className="text-purple-600 font-medium mb-2">Skills</p>
        <h2 className="text-4xl font-bold mb-12">
          Technologies I Work With
        </h2>

        {/* Skills grid */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">

          {[
            { name: "HTML5", icon: "fa-html5" },
            { name: "CSS3", icon: "fa-css3-alt" },
            { name: "JavaScript", icon: "fa-js" },
            { name: "React", icon: "fa-react" },
            { name: "Tailwind CSS", icon: "fa-wind" },
            { name: "Bootstrap", icon: "fa-bootstrap" },
            { name: "Git & GitHub", icon: "fa-git-alt" },
            { name: "Responsive Design", icon: "fa-mobile-screen" },
          ].map((skill, index) => (
            <div
              key={index}
              className="
                group
                p-6 rounded-2xl
                border
                bg-white
                hover:shadow-xl
                hover:-translate-y-1
                transition-all duration-300
                text-center
              "
            >
              {/* Icon */}
              <div
                className="
                  w-14 h-14 mx-auto
                  flex items-center justify-center
                  rounded-full
                  bg-purple-100
                  text-purple-600
                  text-2xl
                  mb-4
                  transition
                  group-hover:bg-purple-600
                  group-hover:text-white
                "
              >
                <i className={`fa-brands ${skill.icon}`}></i>
              </div>

              {/* Text */}
              <p className="font-medium text-gray-800">
                {skill.name}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Skills;
