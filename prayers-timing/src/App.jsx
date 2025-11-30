import "./App.css";
import Container from "@mui/material/Container";
import MainContent from "./Component/mainContent";

function App() {
  return (
    <>
      <div
        style={{
          background: "",
          display: "flex",
          justifyContent: "center",
          width: "100vw",
          marginTop:"-115px"
        }}
      >
        <Container
          maxWidth="xl"
          style={{ background: "", width: "100%", marginBottom:"0px" }}
        >
          <MainContent style={{width:"100%"}}></MainContent>
        </Container>
      </div>
    </>
  );
}

export default App;
