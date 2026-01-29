import LearningCategories from "@/components/ui/LearningCategories";
import Section from "@/components/ui/Section";
import IntroCourses from "@/components/ui/IntroCourses";
import StudentFeadback from "@/components/ui/StudentFeadback";
export default function Home() {

  return (
    <main>
      <Section />
      <LearningCategories />
      <IntroCourses />
      <StudentFeadback />
    </main>
  );
}
