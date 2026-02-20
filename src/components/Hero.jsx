const Hero = () => {
    return (
        <section id="about" className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center scroll-mt-24">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                { /*LEFT CONTENT*/ }
                <div className="text-center md:text-left">
                    <p className="text-gray-600 mb-2">Hello, I'm</p>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                        Jyoti
                    </h1>
                    <p className="text-gray-500 mb-6">
                        A passionate <span className="text-purple-600 font-medium">Frontend Developer</span>
skilled in building responsive and user-friendly web interfaces using 
HTML, CSS, JavaSript, React, and Tailwind CSS.
                    </p>

                    <button className="mt-6 px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition">
                        Contact Me
                    </button>
                </div>

{ /*RIGHT IMAGE*/}
<div className="flex justify-center md:justify-end relative">
  
  {/* Glow background */}
 <div className="absolute w-96 h-96 bg-gradient-to-br from-pink-300 via-purple-400 to-indigo-400 rounded-full blur-3xl opacity-80"></div>

  {/* Image */}
 <img
  src="sticker.png"
  alt="Frontend Developer"
  className="relative w-80 md:w-96 lg:w-[420px] z-10 drop-shadow-2xl"
/>


</div>

</div>
        </section>
    );
};
export default Hero