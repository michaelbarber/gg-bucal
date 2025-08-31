export default function Home() {
    return (
        <main>
            {/* Hero Section with video background */}
            <section
                id="hero"
                className="relative h-screen flex flex-col items-center justify-center text-center text-white"
            >
                {/* Background video */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="/499A1431.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>

                {/* Dark overlay for text contrast */}
                <div className="absolute inset-0 bg-black/25"></div>

                {/* Hero content */}
                <div className="relative z-10 px-200">
                    <img src="/Wellness Bucal by GG_logo-22.png" alt="GG Bucal Logo"/>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-6 z-10 animate-bounce text-2xl">↓</div>
            </section>

            {/* About Me Section */}
            <section
                id="about me"
                className="h-screen flex items-center justify-center bg-gray-100"
            >
                <h2 className="text-4xl">About Me</h2>
            </section>

            {/* Services Section */}
            <section
                id="services"
                className="h-screen flex items-center justify-center bg-gray-200"
            >
                <h2 className="text-4xl">Services</h2>
            </section>

            {/* Contact Section */}
            <section
                id="contact"
                className="h-screen flex items-center justify-center bg-gray-200"
            >
                <h2 className="text-4xl">Get in Touch</h2>
            </section>
        </main>
    );
}
