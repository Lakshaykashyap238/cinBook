
import { useCallback, useState } from "react";

import Preloader from "./components/Preloader";

import Login from "./pages/Login/Login";
import SignUp from "./pages/Login/SignUp/SignUp";
import LanguageSelection from "./pages/Login/LanguageSelection/LanguageSelection";
import Home from "./pages/Login/Home/Home";

import { LanguageProvider } from "./context/LanguageContext";
import SeatBooking from "./components/SeatBooking/SeatBooking";

import "./App.css";

// MOVIE INTERFACE

export interface Movie {
  id?: number | string;
  title: string;
  poster?: string;
  year?: string;
  duration?: string;
  genre?: string;
  description?: string;
  imdb?: string;
  letterboxd?: string;
  criticScore?: string;
  status?: string;

  [key: string]: unknown;
}

// ACCOUNT INTERFACES

interface Account {
  name: string;
  userId: string;
  email: string;
  password: string;
}

interface SavedUser {
  name: string;
  userId: string;
  email: string;
}

// PAGE TYPES

type Page =
  | "login"
  | "signup"
  | "language"
  | "home"
  | "seatbooking";

// LOCAL STORAGE HELPER

function getLocalStorageData<T>(
  key: string,
  fallback: T
): T {
  try {
    const savedData = localStorage.getItem(key);

    return savedData
      ? (JSON.parse(savedData) as T)
      : fallback;
  } catch {
    return fallback;
  }
}

// APP COMPONENT

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const [currentPage, setCurrentPage] =
    useState<Page>("login");

  const [newUser, setNewUser] =
    useState<SavedUser | null>(() =>
      getLocalStorageData<SavedUser | null>(
        "cinbookCurrentUser",
        null
      )
    );

  const [selectedLanguage, setSelectedLanguage] =
    useState<string | null>(null);

  const [selectedMovie, setSelectedMovie] =
    useState<Movie | null>(null);

  // PRELOADER AND SESSION RESTORE

  const handleLoadingComplete = useCallback(() => {
    const savedUser =
      getLocalStorageData<SavedUser | null>(
        "cinbookCurrentUser",
        null
      );

    setIsLoading(false);

    if (savedUser) {
      setNewUser(savedUser);

      const savedLanguage =
        getLocalStorageData<string | null>(
          `cinbookLanguages_${savedUser.userId}`,
          null
        );

      if (
        savedLanguage === "Hindi" ||
        savedLanguage === "English"
      ) {
        setSelectedLanguage(savedLanguage);
        setCurrentPage("home");
      } else {
        setSelectedLanguage(null);
        setCurrentPage("language");
      }
    } else {
      setCurrentPage("login");
    }
  }, []);

  // LOGIN

  const handleLogin = useCallback(
    (userId: string, password: string) => {
      const users =
        getLocalStorageData<Account[]>(
          "cinbookUsers",
          []
        );

      const enteredUserId =
        userId.trim().toLowerCase();

      const matchedUser = users.find(
        (user) =>
          (
            user.userId.toLowerCase() ===
              enteredUserId ||
            user.email.toLowerCase() ===
              enteredUserId
          ) &&
          user.password === password
      );

      if (!matchedUser) {
        alert("Invalid User ID or Password.");
        return;
      }

      const safeUser: SavedUser = {
        name: matchedUser.name,
        userId: matchedUser.userId,
        email: matchedUser.email,
      };

      localStorage.setItem(
        "cinbookCurrentUser",
        JSON.stringify(safeUser)
      );

      setNewUser(safeUser);

      const savedLanguage =
        getLocalStorageData<string | null>(
          `cinbookLanguages_${safeUser.userId}`,
          null
        );

      if (
        savedLanguage === "Hindi" ||
        savedLanguage === "English"
      ) {
        setSelectedLanguage(savedLanguage);
        setCurrentPage("home");
      } else {
        setSelectedLanguage(null);
        setCurrentPage("language");
      }

      setSelectedMovie(null);
    },
    []
  );

  // SIGNUP

  const handleCreateAccount = useCallback(
    (account: Account) => {
      const existingUsers =
        getLocalStorageData<Account[]>(
          "cinbookUsers",
          []
        );

      const normalizedUserId =
        account.userId.trim().toLowerCase();

      const normalizedEmail =
        account.email.trim().toLowerCase();

      const alreadyExists = existingUsers.some(
        (user) =>
          user.userId.trim().toLowerCase() ===
            normalizedUserId ||
          user.email.trim().toLowerCase() ===
            normalizedEmail
      );

      if (alreadyExists) {
        alert("User ID or Email already exists.");
        return;
      }

      const newAccount: Account = {
        ...account,
        name: account.name.trim(),
        userId: account.userId.trim(),
        email: account.email.trim().toLowerCase(),
      };

      localStorage.setItem(
        "cinbookUsers",
        JSON.stringify([
          ...existingUsers,
          newAccount,
        ])
      );

      const safeUser: SavedUser = {
        name: newAccount.name,
        userId: newAccount.userId,
        email: newAccount.email,
      };

      localStorage.setItem(
        "cinbookCurrentUser",
        JSON.stringify(safeUser)
      );

      setNewUser(safeUser);
      setSelectedLanguage(null);
      setSelectedMovie(null);
      setCurrentPage("language");
    },
    []
  );

  // LANGUAGE SELECTION

  const handleLanguageComplete = useCallback(
    (language: string) => {
      if (!newUser) return;

      if (
        language !== "Hindi" &&
        language !== "English"
      ) {
        return;
      }

      localStorage.setItem(
        `cinbookLanguages_${newUser.userId}`,
        JSON.stringify(language)
      );

      setSelectedLanguage(language);
      setSelectedMovie(null);
      setCurrentPage("home");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    },
    [newUser]
  );

  // CHANGE LANGUAGE FROM HOME

  const handleChangeLanguage = useCallback(() => {
    if (!newUser) return;

    setSelectedMovie(null);
    setCurrentPage("language");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [newUser]);

  // MOVIE SELECTION

  const handleMovieSelect = useCallback(
    (movie: Movie) => {
      if (movie.status !== "now") {
        alert(
          "Tickets for this movie are coming soon!"
        );
        return;
      }

      setSelectedMovie(movie);
      setCurrentPage("seatbooking");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    },
    []
  );

  // BACK TO HOME

  const handleBackToHome = useCallback(() => {
    setSelectedMovie(null);
    setCurrentPage("home");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  // LOGOUT

  const handleLogout = useCallback(() => {
    localStorage.removeItem("cinbookCurrentUser");

    setNewUser(null);
    setSelectedLanguage(null);
    setSelectedMovie(null);

    setCurrentPage("login");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  // PRELOADER

  if (isLoading) {
    return (
      <Preloader
        onComplete={handleLoadingComplete}
      />
    );
  }

  // LOGIN PAGE

// LOGIN PAGE

if (currentPage === "login") {
  return (
    <LanguageProvider
      language={selectedLanguage ?? "English"}
      onLanguageChange={handleLanguageComplete}
    >
      <Login
        onLogin={handleLogin}
        onCreateAccount={() =>
          setCurrentPage("signup")
        }
      />
    </LanguageProvider>
  );
}

  // SIGNUP PAGE
// SIGNUP PAGE

if (currentPage === "signup") {
  return (
    <LanguageProvider
      language={selectedLanguage ?? "English"}
      onLanguageChange={handleLanguageComplete}
    >
      <SignUp
        onCreateAccount={handleCreateAccount}
        onSignIn={() =>
          setCurrentPage("login")
        }
      />
    </LanguageProvider>
  );
}

  // LANGUAGE SELECTION PAGE

 // LANGUAGE SELECTION PAGE

if (
  currentPage === "language" &&
  newUser
) {
  return (
    <LanguageProvider
      language={selectedLanguage ?? "English"}
      onLanguageChange={handleLanguageComplete}
    >
      <LanguageSelection
        userName={newUser.name}
        onLanguageSelect={handleLanguageComplete}
      />
    </LanguageProvider>
  );
}

  // HOME AND SEAT BOOKING

  if (
    (currentPage === "home" ||
      currentPage === "seatbooking") &&
    newUser &&
    selectedLanguage
  ) {
    return (
      <LanguageProvider
        language={selectedLanguage}
        onLanguageChange={handleLanguageComplete}
      >
        {currentPage === "home" && (
          <Home
            userName={newUser.name}
            onMovieSelect={handleMovieSelect}
            onLogout={handleLogout}
            onChangeLanguage={handleChangeLanguage}
          />
        )}

        {currentPage === "seatbooking" &&
          selectedMovie && (
            <SeatBooking
              movie={selectedMovie}
              onBack={handleBackToHome}
            />
          )}
      </LanguageProvider>
    );
  }

  return null;
}

export default App;
