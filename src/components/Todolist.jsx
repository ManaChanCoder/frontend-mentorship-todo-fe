import Todo from "./Todo";
import Header from "./Header";
import "./comp.css";

import CheckIcon from "../images/icon-check.svg";
import { useState } from "react";
import { themeStore } from "../store/themeStore";

const Todolist = () => {
  const isDark = themeStore((state) => state.isDark);

  const [todo, setTodo] = useState([
    { id: 1, item: "todo 1", isCompleted: true },
    { id: 2, item: "todo 2", isCompleted: false },
    { id: 3, item: "todo 3", isCompleted: false },
  ]);

  const [ctaTodo, setCtaTodo] = useState([
    { id: 1, btn: "All", isTrue: true },
    { id: 2, btn: "Active", isTrue: false },
    { id: 3, btn: "Completed", isTrue: false },
  ]);

  const [inputTodo, setInputTodo] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [filter, setFilter] = useState("All");

  const handleRemove = (id) => {
    setTodo((prev) => prev.filter((t) => t.id !== id));
  };

  const createTodo = (e) => {
    if (e.key === "Enter") {
      setTodo((prev) => [
        ...prev,
        {
          item: inputTodo,
          id: todo.length + 1,
          isCompleted: isChecked,
        },
      ]);
      setInputTodo("");
      setIsChecked(false);
    }
  };

  const handleClearCompleted = () => {
    setTodo((prev) =>
      prev.filter((completed) => completed.isCompleted !== true)
    );
  };

  const handleUnChecked = (id) => {
    setTodo((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t))
    );
  };

  const filteredTodo = todo.filter((t) => {
    if (filter === "Active") return !t.isCompleted;
    if (filter === "Completed") return t.isCompleted;
    return "All";
  });

  const handleSwitchCategory = (id, action) => {
    setCtaTodo((prev) =>
      prev.map((t) => ({
        ...t,
        isTrue: id === t.id,
      }))
    );
    setFilter(action);
  };

  return (
    <>
      <main className="w-full relative md:flex md:justify-center select-none">
        <Header />

        <section className="absolute w-[90%] top-23 left-3 md:left-[50%] md:-translate-x-1/2 md:w-1/2">
          <div
            className={`rounded-sm p-3 flex items-center gap-2 ${
              isDark ? "bg-black text-white" : "bg-white text-black"
            }`}
          >
            <div
              onClick={() => setIsChecked(!isChecked)}
              className={`h-5 w-5 p-1 rounded-full ${
                isDark ? "bg-blue-500" : "bg-black"
              }`}
            >
              {isChecked ? (
                <img src={CheckIcon} className="w-full h-full" />
              ) : null}
            </div>
            <input
              type="text"
              className={`w-full outline-0 border-0 ${
                isDark ? "placeholder-white" : "placeholder-black"
              }`}
              placeholder="Create todo..."
              onChange={(e) => setInputTodo(e.target.value)}
              value={inputTodo}
              onKeyDown={createTodo}
            />
          </div>

          <ul
            className={`mt-7 space-y-2 rounded-sm shadow-lg ${
              isDark ? "bg-black" : "bg-white"
            }`}
          >
            {filteredTodo.map((t) => (
              <Todo
                todo={t.item}
                id={t.id}
                isCompleted={t.isCompleted}
                key={t.id}
                ctaRemove={handleRemove}
                unCheck={handleUnChecked}
              />
            ))}
            {todo.length > 0 && (
              <div
                className={`flex justify-between py-2 px-5 rounded-sm ${
                  isDark ? "bg-black text-white" : "bg-white"
                }`}
              >
                <span className="block opacity-50">
                  {todo.length} items left
                </span>
                <div className="hidden md:flex gap-3">
                  {ctaTodo.map((cta) => (
                    <button
                      className={`${
                        cta.isTrue ? "text-blue-500 opacity-100" : "opacity-50"
                      }`}
                      key={cta.id}
                      onClick={() => handleSwitchCategory(cta.id, cta.btn)}
                    >
                      {cta.btn}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleClearCompleted}
                  className="block opacity-50"
                >
                  Clear Completed
                </button>
              </div>
            )}
          </ul>

          {todo.length > 0 && (
            <section
              className={`flex justify-center shadow-lg rounded-sm py-3 gap-3 mt-5 md:hidden ${
                isDark ? "bg-black text-white" : "bg-white"
              }`}
            >
              {ctaTodo.map((cta) => (
                <button
                  className={`${
                    cta.isTrue ? "text-blue-500 opacity-100" : "opacity-50"
                  }`}
                  key={cta.id}
                  onClick={() => handleSwitchCategory(cta.id, cta.btn)}
                >
                  {cta.btn}
                </button>
              ))}
            </section>
          )}

          {todo.length > 0 ? (
            <span className="block text-center mt-10 opacity-50">
              Drag and drop to reorder list
            </span>
          ) : (
            <span className="block mt-20 text-2xl md:text-3xl font-semibold text-center opacity-50">
              No item left.
            </span>
          )}
        </section>
      </main>
    </>
  );
};

export default Todolist;
