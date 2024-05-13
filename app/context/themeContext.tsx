import React, { createContext, useContext, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editDarkModeSavedValue } from "./actions/userProfileActions";
import { User } from "./types";

// Define your light and dark themes
const lightTheme = {
  dark: false,
  primary: "#FFFFFF",
  secondary: "",
  navigatorBackground: "#FFFFFF",
  background: "#F6F6F7",
  iconPrimary: "#4CBB17",
  disabled: "#C0C2C9",
  text: "#000000",
};

const darkTheme = {
  dark: true,
  navigatorBackground: "#181A1F",
  primary: "#20222A",
  secondary: "",
  iconPrimary: "#4CBB17",
  background: "#191B20",
  disabled: "",
  text: "#FFFFFF",
};

// Create a context for the theme
const ThemeContext = createContext<{
  theme: {
    disabled: string;
    navigatorBackground: string;
    background: string;
    text: string;
    dark: boolean;
    iconPrimary: string;
    primary: string;
    secondary: string;
  };
  toggleThemeSave: () => void;
  setTheme: (val: boolean) => void;
}>(
  {} as {
    theme: {
      disabled: string;

      navigatorBackground: string;
      background: string;
      text: string;
      dark: boolean;
      iconPrimary: string;
      primary: string;
      secondary: string;
    };
    toggleThemeSave: () => void;
    setTheme: (val: boolean) => void;
  }
);

// Custom hook to consume the theme
export const useTheme = () => useContext(ThemeContext);

// ThemeProvider component to wrap your app
export const ThemeProvider = ({ children }: any) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const dispatch = useDispatch<any>();
  const userData = useSelector((state: any) => state.auth).user as User;

  // Function to toggle between light and dark mode
  const toggleThemeSave = () => {
    setIsDarkMode(!isDarkMode);
    dispatch(
      editDarkModeSavedValue(userData.id, !isDarkMode, (err) => {
        console.error(err);
      })
    );
  };
  const setTheme = (value: boolean) => {
    setIsDarkMode(value);
  };
  // Set the current theme based on the mode
  const currentTheme = isDarkMode ? darkTheme : lightTheme;

  // Provide the theme context value to children
  return (
    <ThemeContext.Provider
      value={{ theme: currentTheme, toggleThemeSave, setTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
