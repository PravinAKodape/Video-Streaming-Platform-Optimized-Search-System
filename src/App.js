import './App.css';
import Body from './Components/Body';
import Head from './Components/Head';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Watchpage from './Components/Watchpage';
import MainContainer from './Components/MainContainer';

function App() {

 const appRouter = createBrowserRouter([
  { path:"/", 
    element:  <Body/>,
    children: [
      { path:"/", 
        element: <MainContainer/>
      },
      { path:"/watch", 
        element: <Watchpage/>
      }
    ],
  }
 ])

  return (
    <div className=" ">
     <Head/>
     <RouterProvider router={appRouter} />
    </div>
  );
}

export default App;
