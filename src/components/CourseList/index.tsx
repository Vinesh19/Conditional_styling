import CourseItem from "../CourseItem";

const CourseList = ({ items, onDeleteItem }) => {
  return (
    <ul>
      {items.map((goal) => (
        <CourseItem key={goal.id} id={goal.id} onDeleteItem={onDeleteItem}>
          {goal.text}
        </CourseItem>
      ))}
    </ul>
  );
};

export default CourseList;
