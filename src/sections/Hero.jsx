
import { Button } from "@/components/Button";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { DeveloperCard } from "@/components/DeveloperCard";

const skills = [
    "Java",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Git",
    "Github Actions"
];

export const Hero = () => {
    return <section className="relative min-h-screen flex items-center overflow-hidden">

        {/* pozadinata */}
        <div className="absolute inset-0">
            <img src="/hero-bg.jpg" alt="Hero image" className="w-full h-full object-cover opacity-40"/>

            <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background"/>
        </div>

        {/* zeleni topki */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(30)].map((_, i) => (
                <div
                    key={i}
                    className="absolute w-1.5 h-1.5 rounded-full opacity-60"
                    style={{
                        backgroundColor: "#20B2A6",
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
                        animationDelay: `${Math.random() * 5}s`,
                    }}
                />
            ))}
        </div>

        {/* vnatreshen kontent */}
        <div className="container w-full min-w-0 mx-auto px-6 pt-32 pb-28 relative z-10">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* levo - tekstot */}
                <div className="space-y-8 min-w-0">

                    <div className="animate-fade-in">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"/>
                            Computer Science Student
                        </span>
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                            Building <span className="text-primary glow-text">software,</span>
                            <br />
                            <span className="font-serif italic font-normal text-white"> one project at a time.</span>
                        </h1>

                        <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                            I started out repairing computers,
                            but somewhere along the way,
                            I became more interested in building software than fixing hardware.
                            I'm now studying Computer Science and exploring
                            different areas of software development through my own projects.
                        </p>
                    </div>

                    {/* Kopchinja */}
                    <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">

                        <Button size="lg" className="hover:cursor-pointer">
                            Contact Me <ArrowRight className="w-5 h-5" />
                        </Button>

                        <AnimatedBorderButton>
                            <Download className="w-5 h-5"/>
                            Download CV
                        </AnimatedBorderButton>

                    </div>

                    {/* Linkovi */}
                    <div className="flex flex-wrap items-center gap-4 animate-fade-in animation-delay-400">

                        <span className="text-sm text-muted-foreground">
                            Follow Me:
                        </span>

                        {[
                            {icon: FaGithub, href: "https://github.com/dariosofreski1"},
                            {icon: FaLinkedin, href: "https://www.linkedin.com/in/dario-sofreski1/"},
                            {icon: FaInstagram, href: "https://www.instagram.com/sofreski_/"},
                        ].map((social, idx) => (
                            <a
                                key={idx}
                                href={social.href}
                                className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:cursor-pointer"
                            >
                                <social.icon className="w-5 h-5"/>
                            </a>
                        ))}

                    </div>

                </div>

                {/* desno - Developer Card */}
                <div className="w-full min-w-0">
                    <DeveloperCard />
                </div>

            </div>

            {/* Skills del */}
            <div className="mt-20 w-full min-w-0 animate-fade-in animation-delay-600">

                <p className="text-sm text-muted-foreground mb-6 text-center">
                    Technologies I work with
                </p>

                <div className="relative overflow-hidden">

                    <div className="flex animate-krug">
                        {[...skills, ...skills].map((skill, idx) => (
                            <div key={idx} className="shrink-0 px-8 py-4">
                                <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                                    {skill}
                                </span>
                            </div>
                        ))}
                    </div>

                </div>

            </div>

        </div>

        {/* Skroll */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-fade-in animation-delay-800">

            <a href="#about"
                className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary">

                <span className="text-xs uppercase tracking-wider">
                    Scroll
                </span>

                <ChevronDown className="w-6 h-6 animate-bounce" />

            </a>

        </div>

    </section>
}
