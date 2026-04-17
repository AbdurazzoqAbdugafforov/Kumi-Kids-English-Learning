const fs = require("fs");
const path = require("path");

const enDict = {
  language: {
    label: "Language",
    en: "English",
    ru: "Russian",
    uz: "Uzbek",
  },
  common: {
    login: "Log In",
    register: "Sign Up",
    logout: "Log Out",
    kidsMode: "Kids Mode",
    parentsMode: "Parents Mode",
    core: "Core",
    extra: "Extra",
    admin: "Admin",
  },
  home: {
    heroBadge: "Simple and fun for kids",
    heroTitle: "Learn English through Play",
    heroDesc:
      "Short daily lessons, mini tests, and fun games to keep children motivated.",
    ctaStart: "Get Started",
    ctaLogin: "Log In",
  },
  dashboard: {
    greetingMorning: "☀️ Good morning",
    greetingAfternoon: "🌤 Good afternoon",
    greetingEvening: "🌙 Good evening",
    chooseAdventure: "Choose your next adventure! ✨",
    recentWins: "Your Latest Wins 🏅",
    noActivity: "No activity yet",
  },
  auth: {
    login: {
      title: "Welcome Back!",
      subtitle: "Log in to continue your adventure 🚀",
      email: "Email Address",
      password: "Password",
      submit: "Log In",
      noAccount: "No account yet?",
      signUpFree: "Sign Up Free!",
      errorFailed: "Login failed",
    },
    register: {
      title: "Join KUMI KIDS!",
      subtitle: "Create your free account and start learning 🌟",
      yourName: "Your Name",
      email: "Email Address",
      password: "Password",
      confirmPassword: "Confirm Password",
      minChars: "Min. 8 characters",
      useAtLeast: "Use at least 8 characters",
      repeatPassword: "Repeat password",
      submit: "Create My Account 🎉",
      already: "Already have an account?",
      login: "Log In",
      mismatch: "Passwords do not match",
      failed: "Registration failed",
    },
  },
  profile: {
    title: "My Profile",
    subtitle: "Your account info and progress stats",
    totalXp: "Total XP",
    level: "Level",
    streak: "Day Streak",
    testsDone: "Tests Done",
    displayName: "Display Name",
    charsLeft: "characters left",
    chooseCharacter: "Choose your character 🎉",
    premiumCharacters: "Premium Characters ✨",
    cancel: "Cancel",
    saveChanges: "Save Changes",
    editProfile: "Edit Profile",
    changePassword: "Change Password",
    currentPassword: "Current Password",
    newPassword: "New Password",
    confirmPassword: "Confirm New Password",
    saving: "Saving...",
  },
};

function getTranslation(key) {
  const parts = key.split(".");
  let current = enDict;
  for (const part of parts) {
    if (current && current[part]) {
      current = current[part];
    } else {
      return key; // return key if not found
    }
  }
  return typeof current === "string" ? current : key;
}

function processFiles(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processFiles(fullPath);
    } else if (fullPath.endsWith(".tsx") || fullPath.endsWith(".ts")) {
      let content = fs.readFileSync(fullPath, "utf-8");

      const original = content;

      // Imports
      content = content.replace(
        /import\s*\{\s*useLanguage\s*\}\s*from\s*['"]@\/components\/providers\/LanguageProvider['"]\s*;/g,
        "",
      );
      content = content.replace(
        /import\s*\{\s*LanguageProvider\s*\}\s*from\s*['"]@\/components\/providers\/LanguageProvider['"]\s*;/g,
        "",
      );
      content = content.replace(
        /import\s*\{\s*LanguageSwitcher\s*\}\s*from\s*['"]@\/components\/ui\/LanguageSwitcher['"]\s*;/g,
        "",
      );

      // Hooks - be careful not to remove other hooks by accident.
      content = content.replace(
        /const\s*\{\s*[^}]*t\s*[^}]*\}\s*=\s*useLanguage\(\)\s*;/g,
        "",
      );

      // Tags
      content = content.replace(/<LanguageSwitcher[^>]*\/>/g, "");
      content = content.replace(/<LanguageProvider>/g, "");
      content = content.replace(/<\/LanguageProvider>/g, "");

      // t(...)
      content = content.replace(/\{t\(['"`](.+?)['"`]\)\}/g, (match, key) => {
        const trans = getTranslation(key);
        return `"${trans}"`;
      });
      content = content.replace(/\bt\(['"`](.+?)['"`]\)/g, (match, key) => {
        const trans = getTranslation(key);
        return `"${trans}"`;
      });

      if (content !== original) {
        fs.writeFileSync(fullPath, content, "utf-8");
        console.log("Updated", fullPath);
      }
    }
  }
}

processFiles(path.join(__dirname, "../src"));
