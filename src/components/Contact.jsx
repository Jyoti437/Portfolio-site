const Contact = () => {
    return(
        <section id="contact" className="bg-[#F9F5FF] py-20 scroll-mt-24">
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
                {/* Left Contact */}
                <div>
                    <p className="text-purple-600 mb-2">Contact Me</p>
                    <h2 className="text-3xl font-semibold leading-snug mb-6">
                        Let's talk about your next web project.
                        <br/>
                        I'm a frontend developer fresher, open to internships and entry-level roles.
                    </h2>
                </div>
                {/* Right Email */}
                <div className="flex md:justify-end items-start">
                    <a href="mailto:jyotirojia1@gmail.com"
                    className="text-purple-600 font-medium underline"
                    >
                        jyotirojia1@gmail.com
                    </a>
                </div>
            </div>
            {/* Form */}
            <div className="max-w-6xl mx-auto px-6 mt-12">
                <form className="space-y-6">
                    <input type="text" placeholder="Your name"
                    className="w-full bg-transparent border-b border-gray-300 py-3 outline-none focus:border-purple-600"/>

                      <input type="email" placeholder="Your email"
                    className="w-full bg-transparent border-b border-gray-300 py-3 outline-none focus:border-purple-600"/>

                    <textarea placeholder="Tell me about your requirement or opportunity"
                    rows="4"
                    className ="w-full bg-transparent border-b border-gray-300 py-3 outline-none focus:border-purple-600">
                    </textarea>
                    <button type="submit" className="bg-purple-600 text-white px-8 py-3 rounded-full hover:bg-purple-700 transition"
                    >Send Message</button>
                </form>
            </div>
        </section>
    );
};
export default Contact;