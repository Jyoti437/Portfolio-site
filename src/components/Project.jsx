import project1 from "../assets/projects/project1.png"
import project2 from "../assets/projects/project2.png";
import project3 from "../assets/projects/project3.png";




const Projects = () =>{
    return(
        <section id="projects" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50 scroll-mt-24">
          <div className="max-w-6xl mx-auto px-4">
           {/* Top heading row */}
           <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
            <div>
                <p className="text-purple-600 font-medium mb-2">Portfolio</p>
                <h2 className="text-4xl font-bold">
                    All Creative <br/> Projects
                </h2>
            </div>

            <a
            href="#"
            className="mt-4 md:mt-0 text-purple-600 font-medium flex items-center gap-2 hover:gap-3 transition-all"
            >
                Explore More
                <i className="fa-solid fa-arrow-right"></i>
            </a>
           </div>

           {/* projects cards */}

         <div className="grid gap-16 md:grid-cols-3">

  {/* Project Item */}
  <div className="group relative">
    <div className="relative rounded-3xl overflow-hidden bg-white shadow-sm">
      <img
        src={project1}
        alt="Headphones Website"
        className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-105"
      />
     {/* Hover overlay */}
     <div className="
     absolute inset-0
     bg-black/40
     flex items-center justify-center
     opacity-0
     group-hover:opacity-100
     transition-opacity duration-300
     ">
        <span className="text-white text-sm font-medium tracking-wide">
            View Project
        </span>
     </div>

    </div>


    <h3 className="mt-6 text-lg font-semibold text-gray-900">
      Headphones Website
    </h3>

    <p className="mt-1 text-sm text-gray-500">
      Responsive website using HTML, CSS & Bootstrap.
    </p>
  </div>

  {/* Project Item */}
  <div className="group relative">
    <div className="relative rounded-3xl overflow-hidden bg-white shadow-sm">
      <img
        src={project2}
        alt="Coffee Shop Website"
        className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-105"
      />
{/* Hover overlay */}
     <div className="
     absolute inset-0
     bg-black/40
     flex items-center justify-center
     opacity-0
     group-hover:opacity-100
     transition-opacity duration-300
     ">
        <span className="text-white text-sm font-medium tracking-wide">
            View Project
        </span>
     </div>

    </div>

    <h3 className="mt-6 text-lg font-semibold text-gray-900">
      Coffee Shop Website
    </h3>

    <p className="mt-1 text-sm text-gray-500">
      Static UI website with modern layout.
    </p>
  </div>

  {/* Project Item */}
  <div className="group relative">
    <div className="relative rounded-3xl overflow-hidden bg-white shadow-sm">
      <img
        src={project3}
        alt="React Portfolio"
        className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-105"
      />
{/* Hover overlay */}
     <div className="
     absolute inset-0
     bg-black/40
     flex items-center justify-center
     opacity-0
     group-hover:opacity-100
     transition-opacity duration-300
     ">
        <span className="text-white text-sm font-medium tracking-wide">
            View Project
        </span>
     </div>

    </div>

    <h3 className="mt-6 text-lg font-semibold text-gray-900">
      React Portfolio
    </h3>

    <p className="mt-1 text-sm text-gray-500">
      Personal portfolio built with React & Tailwind CSS.
    </p>
  </div>

</div>





             </div>
          
        </section>
    );
};

export default Projects;