import { useState } from "react";
import CourseInput from "./components/CourseInput";
import CourseList from "./components/CourseList";

const App = () => {
  const [courseGoal, setCourseGoal] = useState([
    { text: "Do all task", id: "g1" },
    { text: "Finish React", id: "g2" },
  ]);

  const addGoalHandler = (enteredText) => {
    setCourseGoal((prev) => [
      { text: enteredText, id: Date.now().toString() },
      ...prev,
    ]);
  };

  const deleteGoalHandler = (goalId) => {
    setCourseGoal((prev) => prev.filter((goal) => goal.id !== goalId));
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <section className="w-120 mx-auto mt-10 p-6 shadow-md bg-white">
        <CourseInput onAddGoal={addGoalHandler} />
      </section>

      <section className="w-132 mx-auto mt-10">
        <CourseList items={courseGoal} onDeleteItem={deleteGoalHandler} />
      </section>
    </div>
  );
};

export default App;
