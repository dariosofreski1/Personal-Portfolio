import { Code2 } from "lucide-react";

export const DeveloperCard = () => {

    const developerInfo = [
        {key: "name", value: '"Dario Sofreski"'},
         {key: "education", value: '"Computer Science @ FAMNIT"'},
         {key: "focus", value: '"Software"'},
         {key: "learning", value: '"True"'},
    ];

    return (
        <div className="relative max-w-lg mx-auto w-full animate-fade-in animation-delay-400">

            <div className="absolute inset-0 rounded-3xl 
            bg-linear-to-br from-primary/30
            via-transparent to-primary/10
            blur-2xl animate-pulse pointer-events-none"
            />

            <div className="relative glass rounded-2xl border border-border overflow-hidden shadow-2xl">

                <div className="flex  items-center justify-between px-5 py-4 border-b border-border">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-[#ff5f57]"/>
                        <div className="w-3 h-3 rounded-full bg-[#febc2e]"/>
                        <div className="w-3 h-3 rounded-full bg-[#28c840]"/> 
                    </div>

                    <span className="text-sm text-muted-foreground font-mono">
                        developer.js
                    </span>

                    <Code2 className="w-4 h-4 text-muted-foreground"/>
                </div>

                <div className="p-5 sm:p-6 font-mono text-default sm: text-sm leading-loose overflow-x-auto">

                    <div className="text-muted-foreground">
                        // About me
                    </div>

                    <div>
                        <span className="text-[#c792ea]">const </span>
                        <span className="text-[#82aaff]">developer </span>
                        <span className="text-foreground">{"= {"}</span>
                    </div>

                    {developerInfo.map((item) => (
                        <div key={item.key} className="pl-4 whitespace-nowrap">
                            <span className="text-[#82aaff]">
                                {item.key}
                            </span>
                            <span className="text-foreground">: </span>
                            <span className="text-[#c3e88d]">
                                {item.value}
                            </span>
                            <span className="text-foreground">,</span>
                            </div>
                    ))}

                    <div className="text-foreground">
                        {"};"}
                    </div>

                </div>

                <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-border">

                    <div className="flex items-center gap-2">

                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />

                        <span className="text-sm text-primary">Available for work</span>

                    </div>

                    <span className="text-sm text-muted-foreground">
                        JavaScript
                    </span>
                </div>
            </div>

            <div className="relative flex flex-wrap justify-center gap-3 mt-6">

                {["React", "Java", "JavaScript"].map((tech) => (
                    <div
                        key={tech}
                         className="glass px-4 py-2 rounded-xl
                        text-sm text-muted-foreground
                        border border-border
                        hover:border-primary/50
                        hover:text-primary
                        transition-all duration-300"
                        >
                            {tech}
                            </div>
                ))}
            </div>     
        </div>
    );
};