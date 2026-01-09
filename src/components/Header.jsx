import "./comp.css";
import { themeStore } from "../store/themeStore";

import MoonIcon from "../images/icon-moon.svg";
import SunIcon from "../images/icon-sun.svg";

const Header = () => {
  const { isDark, toggleTheme } = themeStore();

  return (
    <>
      <main
        className={`w-full h-48 pt-5 ${
          isDark ? "bg-header-light" : "bg-header-dark"
        }`}
      >
        <section className="flex justify-between items-center md:justify-center md:gap-130 w-[92%] md:w-full">
          <h1 className="text-3xl text-white font-bold pl-2 md:pl-0">TODO</h1>
          {isDark ? (
            <img src={SunIcon} alt="moon icon" onClick={toggleTheme} />
          ) : (
            <img src={MoonIcon} alt="moon icon" onClick={toggleTheme} />
          )}
        </section>
      </main>
    </>
  );
};

export default Header;
