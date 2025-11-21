import { useState, useEffect} from 'react'
import ThemeContext from './context/AppContext'
import Form from './componets/page'
import './index.css'



function App() {
  const [theme, setTheme] = useState('light')
  useEffect(() => {
  document.body.className = theme; 
}, [theme]);

  return (
    <>
    <ThemeContext.Provider value={theme}>
        <Form />
    </ThemeContext.Provider>
    <button className = 'buttonTheme'onClick={() => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
      }}>
        Змінити тему
      </button>
      </>
    )
}

export default App
