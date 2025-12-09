import { useState } from "react";

const CourseInput = ({ onAddGoal }) => {
  const [enteredValue, setEnteredValue] = useState("");
  const [isValid, setIsValid] = useState(true);

  const goalInputChangeHandler = (e) => {
    const value = e.target.value;
    if (value.trim().length > 0) setIsValid(true);
    setEnteredValue(value);
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (enteredValue.trim().length === 0) {
      setIsValid(false);
      return;
    }
    onAddGoal(enteredValue);
    setEnteredValue("");
  };

  return (
    <form onSubmit={submitHandler}>
      <div className="mb-4">
        <label
          className={`font-semibold block mb-2 ${
            !isValid ? "text-red-500" : "text-gray-800"
          }`}
        >
          Course Goal
        </label>
        <input
          type="text"
          value={enteredValue}
          onChange={goalInputChangeHandler}
          className={`w-full border  focus:border-pink-700 focus:bg-pink-100
        outline-none p-2 rounded ${
          isValid ? "border-gray-300 bg-white" : "border-red-500 bg-red-200"
        }`}
        />
      </div>

      <button
        type="submit"
        className="bg-pink-700 text-white px-5 py-2 rounded shadow cursor-pointer hover:bg-pink-800 transition"
      >
        Add Goal
      </button>
    </form>
  );
};

export default CourseInput;
