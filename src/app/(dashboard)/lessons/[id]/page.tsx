import { notFound } from "next/navigation";
import KidsLessonRunner from "@/frontend/components/lessons/KidsLessonRunner";
import { findFoodIslandLesson } from "@/frontend/features/lessons/data/food-island";

export default function LessonPage({ params }: { params: { id: string } }) {
  const lesson = findFoodIslandLesson(params.id);

  if (!lesson) {
    notFound();
  }

  return (
    <div className="w-full h-full bg-white relative">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-100 via-white to-pink-50" />
      <div className="relative z-10 w-full h-full">
        <KidsLessonRunner lesson={lesson} />
      </div>
    </div>
  );
}
