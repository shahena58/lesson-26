
import GlobalStyle from "./components/styles/Global.styles"
import Tutorial from './components/Tutorial'
import { ThemeProvider } from "styled-components";
export default function App() {
    const theme = {
  colors: {
    primary: "white",
    secondary: "#1e1e1e",
    text: "#ffffff"
  }
};
  return (
    <>
    <GlobalStyle / >
    <ThemeProvider theme = {theme} >
    <Tutorial />
    </ThemeProvider>
    </>
  )
}
