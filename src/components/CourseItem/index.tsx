const CourseItem = ({ children, id, onDeleteItem }) => {
  return (
    <li
      onClick={() => onDeleteItem(id)}
      className="mt-4 bg-pink-700 text-white py-3 px-6 rounded hover:bg-pink-800 transition cursor-pointer"
    >
      {children}
    </li>
  );
};

export default CourseItem;
