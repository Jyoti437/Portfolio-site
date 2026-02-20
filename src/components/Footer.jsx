const Footer = () => {
    return(
        <footer className="bg-[white]] py-10 mt-20">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <h3 className="text-lg font-semibold">
                    Jyoti - Frontend Developer
                </h3>
                <p className="text-gray-600 mt-2">
                    Building clean & responsive web interfaces using React.
                </p>
                <p className="text-sm text-gray-400 mt-6">
                    © {new Date().getFullYear()} Jyoti. All rights reserved.
                </p>
            </div>
        </footer>
    );
};
export default Footer;