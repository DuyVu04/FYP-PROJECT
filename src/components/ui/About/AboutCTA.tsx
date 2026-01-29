const AboutCTA = () => {
    return (
        <section className="py-24 bg-background container mx-auto px-6">
            <div className="bg-[#e8e2d6] rounded-[2rem] p-12 md:p-20 text-center space-y-8 dark:bg-card">
                <h2 className="text-4xl font-serif text-black dark:text-foreground">
                    Join our academic community today
                </h2>
                <p className="max-w-xl mx-auto text-black/70 dark:text-muted-foreground">
                    Unlock the doors to prestigious institutions and global scholarship through the mastery of the English language.
                </p>
                <button className="bg-[#8b7355] text-white px-10 py-4 rounded-lg font-bold hover:opacity-90 transition-all shadow-md">
                    Explore Courses
                </button>
            </div>
        </section>
    );
};

export default AboutCTA;