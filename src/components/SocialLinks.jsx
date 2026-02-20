import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
const SocialLinks = () => {
    return (
        <section className="bg-[#F9F5FF] py-12">
            <div className="max-w-6xl mx-auto text-center">
                <h3 className="text-lg font-medium mb-6">
                    Let's be Friends
                </h3>
                <div className="flex justify-center gap-6">
                    <a href="https://github.com/Jyoti437"
                    target="_blank"
                    className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-600 text-white text-xl hover:scale-110 transition">
                        <FaGithub/>
                    </a>

                    <a href="https://linkedin.com/jyoti-rojia-0b0382382"
                    target="_blank"
                    className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-600 text-white text-xl hover:scale-110 transition">
                        <FaLinkedinIn/>
                    </a>

                    <a href="https://instagram.com/yourusername"
                    target="_blank"
                    className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-600 text-white text-xl hover:scale-110 transition">
                        <FaInstagram/>
                    </a>
                </div>
            </div>
        </section>
    );
};
export default SocialLinks;