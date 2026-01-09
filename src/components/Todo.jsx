import DeleteIcon from "../images/icon-cross.svg";
import CheckIcon from "../images/icon-check.svg";

import { themeStore } from "../store/themeStore";

const Todo = ({ todo, id, isCompleted, ctaRemove, unCheck }) => {
  const isDark = themeStore((state) => state.isDark);

  return (
    <>
      <li
        key={id}
        className={`flex justify-between border-b rounded-sm px-5 py-2 select-text ${
          isDark ? "bg-black text-white border-white" : "bg-white border-black"
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            onClick={() => unCheck(id)}
            className={`h-5 w-5 rounded-full p-1 ${
              isDark ? "bg-blue-500" : "bg-black"
            }`}
          >
            {isCompleted ? (
              <img src={CheckIcon} className="w-full h-full select-none" />
            ) : null}
          </div>
          <span
            className={`block ${
              isCompleted ? "line-through opacity-50" : "opacity-100"
            }`}
          >
            {todo}
          </span>
        </div>
        <button
          onClick={() => ctaRemove(id)}
          className="text-red-500 font-bold"
        >
          <img src={DeleteIcon} alt="" />
        </button>
      </li>
    </>
  );
};

export default Todo;
