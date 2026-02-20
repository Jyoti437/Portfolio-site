const Services = () => {
    return (
        <section id="services" className="py-20 bg-white scroll-mt-24">
            <div className="max-w-6xl mx-auto px-4">
                {/* Section heading */}
                <p className="text-purple-600 font-medium mb-2">Services</p>
                <h2 className="text-4xl font-bold mb-12">
                    What actually <br/> I love to do
                </h2>
                {/* Services Card */}
<div className="grid gap-8 md:grid-cols-3">
    {/* Card 1 */}
    <div className="p-8 rounded-xl shadow-md hover:shadow-xl transition">
        <div className="w-14 h-14 flex items-center justify-center rounded-full bg-purple-100">
            <i className="fa-solid fa-magnifying-glass text-purple-600 text-2xl"></i>
        </div>
        <h3 className="mt-6 text-xl font-semibold">
         Frontend Basics
        </h3>
        <p className="mt-3 text-gray-500 text-sm leading-relaxed">
            Creating clean UI using HTML, CSS, Tailwind CSS with focus on layout and responsiveness.
        </p>
    </div>
    {/* Card 2 */}
    <div className="p-8 rounded-xl shadow-md hover:shadow-xl transition">
        <div className="w-14 h-14 flex items-center justify-center rounded-full bg-purple-100">
            <i className="fa-solid fa-pen-nib text-purple-600 text-2xl"></i>
        </div>
        <h3 className="mt-6 text-xl font-semibold">
            UI Implementation
        </h3>
        <p className="mt-3 text-gray-500 text-sm leading-relaxed">
           Converting Figma designs into pixel-perfect responsive web pages.
        </p>
    </div>
    {/* Card 3 */}
    <div className="p-8 rounded-xl shadow-md hover:shadow-xl transition">
        <div className="w-14 h-14 flex items-center justify-center rounded-full bg-purple-100">
            <i className="fa-solid fa-code text-purple-600 text-2xl"></i>
        </div>
        <h3 className="mt-6 text-xl font-semibold">
            Web Responsiveness
        </h3>
        <p className="mt-3 text-gray-500 text-sm leading-relaxed">
            I make websites fully responsive across all screen sizes using mobile-first and best UI pratices.
        </p>
    </div>
    </div>           
 </div>
        </section>
    );
};
export default Services;