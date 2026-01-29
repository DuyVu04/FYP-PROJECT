import Image from 'next/image';

const AboutBoard = () => {
    const members = [
        { name: "Dr. Elena Vance", role: "PhD, Applied Linguistics", img: "/Images/dr-elena.png" },
        { name: "Julian Thorne", role: "Head of Curriculum", img: "/Images/julian.png" },
        { name: "Sarah Jenkins", role: "Literary Specialist", img: "/Images/sarah.png" },
        { name: "Marcus Wu", role: "Dean of Students", img: "/Images/marcus.png" },
    ];

    return (
        <section className="py-24 bg-secondary/30">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold text-foreground mb-4">The Academic Board</h2>
                <div className="w-12 h-0.5 bg-border mx-auto mb-16" />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                    {members.map((m, i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto mb-6 overflow-hidden rounded-full border-4 border-background shadow-lg transition-transform group-hover:scale-105">
                                <Image src={m.img} alt={m.name} fill className="object-cover grayscale hover:grayscale-0 transition-all" />
                            </div>
                            <h3 className="font-bold text-foreground">{m.name}</h3>
                            <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">{m.role}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutBoard;