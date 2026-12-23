import { RouterProvider } from 'react-router-dom';
import '../assets/Styles/App.css'
import { router } from './router/Router';
const App = () => {
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App;