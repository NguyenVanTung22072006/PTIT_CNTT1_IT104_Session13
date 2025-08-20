import { Component } from "react";

interface AppState {
  theme: "light" | "dark";
  language: "english" | "vietnamese";
}

export default class App extends Component<object, AppState> {
  constructor(props: object) {
    super(props);
    this.state = {
      theme: "dark", 
      language: "vietnamese",
    };
  }

  render() {
    const { theme, language } = this.state;
    const appStyle = {
      backgroundColor: theme === "light" ? "white" : "black",
      color: theme === "light" ? "black" : "white",
      padding: "20px",
      border: "1px solid gray",
    };

    const themeText = theme === "light" ? "Sáng": "Tối"

    const languageText =
      language === "vietnamese" ? "Tiếng Việt" : "English";

    return (
      <div style={appStyle}>
        <h2>Nền: {themeText}</h2>
        <h2>Ngôn ngữ: {languageText}</h2>
      </div>
    );
  }
}
