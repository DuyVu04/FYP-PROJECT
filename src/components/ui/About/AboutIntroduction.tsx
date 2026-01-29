import Image from 'next/image';

const AboutIntroduction = () => {
    return (
        <section className="py-20 bg-background container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="space-y-6">
                    <h2 className="font-serif text-3xl italic tracking-tight text-foreground font-bold">Our Academic Roots</h2>
                    <div className="space-y-4 text-muted-foreground leading-relaxed">
                        <p>
                            Designed for university students, our platform bridges the gap between traditional scholarship and modern digital accessibility.
                        </p>
                        <p>
                            We began in the historic halls of academia, dedicated to providing rigorous English language training for the next generation of scholars.
                        </p>
                        <p className="font-medium text-foreground/80">
                            Our curriculum is crafted by educators who believe that language is more than communication—it is the key to unlocking global opportunities.
                        </p>
                    </div>
                </div>
                <div className="relative h-[450px] overflow-hidden rounded-2xl shadow-2xl">
                    <Image
                        src="/Images/library.png" // Thay bằng ảnh giá sách của bạn
                        alt="Academic Library"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
};

export default AboutIntroduction;