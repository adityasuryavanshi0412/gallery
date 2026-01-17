import { useState } from "react";
import "./App.css";
import { useEffect } from "react";
import Loading from "./components/Loading";
import Navbar from "./components/Navbar";
import MainContaint from "./components/MainContaint";

function App() {
  const [Data, setData] = useState([]);
  const [Page, setPage] = useState(2);

  useEffect(() => {
    fetch(`https://picsum.photos/v2/list?page=${Page}&limit=10`)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        // console.log(Data)
      });
  }, [Page]);

  return (
    <>
      <div className="App">
        {Data.length === 0 ? (
          <Loading />
        ) : (
          <>
            <Navbar />
            <MainContaint Data={Data} setPage={setPage} Page={Page} />
          </>
        )}
      </div>
    </>
  );
}

export default App;
