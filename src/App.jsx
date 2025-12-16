import { useState, useEffect, useRef } from 'react'
import './App.css'
import ProjectsHeader from './components/ProjectsHeader'

function App() {
  // --- ESTADOS ---
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("kittyTodos")
    return saved ? JSON.parse(saved) : []
  })
  
  const [completedDays, setCompletedDays] = useState(() => {
    const saved = localStorage.getItem("kittyCalendar")
    return saved ? JSON.parse(saved) : []
  })

  const [input, setInput] = useState('')
  const [catMood, setCatMood] = useState('normal')

  // --- NUEVO: ESTADO DEL SONIDO ---
  const [isSoundOn, setIsSoundOn] = useState(false)
  
  // Referencias a los audios para no recargarlos
  const purrAudioRef = useRef(new Audio('/ronroneo.mp3'))
  const bellAudioRef = useRef(new Audio('/campana.mp3'))
  const pencilAudioRef = useRef(new Audio('/lapiz.mp3'))

  // --- CÁLCULOS ---
  const totalTasks = todos.length
  const completedTasks = todos.filter(todo => todo.completed).length
  const progressPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100)
  const todayString = new Date().toISOString().split('T')[0]

  // --- EFECTOS ---
  useEffect(() => {
    localStorage.setItem("kittyTodos", JSON.stringify(todos))
    localStorage.setItem("kittyCalendar", JSON.stringify(completedDays))
  }, [todos, completedDays])

  useEffect(() => {
    if (progressPercentage === 100 && totalTasks > 0) {
      if (!completedDays.includes(todayString)) {
        setCompletedDays([...completedDays, todayString])
        setCatMood('happy')
      }
    }
  }, [progressPercentage, totalTasks, completedDays, todayString])

  // --- NUEVO: CONTROL DEL RONRONEO AMBIENTAL ---
  useEffect(() => {
    // Configuración inicial del loop
    purrAudioRef.current.loop = true;
    purrAudioRef.current.volume = 0.05; // ¡MUY SUTIL! (5% de volumen)

    // Configuración de efectos
    bellAudioRef.current.volume = 0.2; // 20% volumen
    pencilAudioRef.current.volume = 0.2;

    if (isSoundOn) {
      // Intentar reproducir (el navegador requiere interacción previa)
      purrAudioRef.current.play().catch(e => console.log("Audio play failed:", e));
    } else {
      purrAudioRef.current.pause();
    }

    // Limpieza al desmontar
    return () => {
      purrAudioRef.current.pause();
    }
  }, [isSoundOn]);

  // Función helper para reproducir efectos
  const playSfx = (type) => {
    if (!isSoundOn) return;
    
    if (type === 'pencil') {
      pencilAudioRef.current.currentTime = 0;
      pencilAudioRef.current.play();
    } else if (type === 'bell') {
      bellAudioRef.current.currentTime = 0;
      bellAudioRef.current.play();
    }
  }

  // --- FUNCIONES ---
  const getDaysInMonth = () => {
    const date = new Date();
    const days = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    return Array.from({ length: days }, (_, i) => i + 1);
  }

  const addTodo = () => {
    if (input.trim() === '') return
    
    // SONIDO LÁPIZ
    playSfx('pencil');

    setTodos([...todos, { id: Date.now(), text: input, completed: false }])
    setInput('')
    setCatMood('happy')
    setTimeout(() => setCatMood('normal'), 2000)
  }

  const deleteTodo = (id) => setTodos(todos.filter(todo => todo.id !== id))

  const toggleComplete = (id) => {
    const newTodos = todos.map(todo => {
      if (todo.id === id) return { ...todo, completed: !todo.completed }
      return todo
    })
    setTodos(newTodos)
    
    const task = newTodos.find(t => t.id === id)
    if (task.completed) {
        // SONIDO CAMPANITA
        playSfx('bell');
        
        setCatMood('happy')
        setTimeout(() => setCatMood('normal'), 2000)
    }
  }

  return (
    <>
      <ProjectsHeader />
      
      {/* --- NUEVO: BOTÓN FLOTANTE DE SONIDO --- */}
      <button 
        className={`sound-toggle-btn ${isSoundOn ? 'on' : 'off'}`}
        onClick={() => setIsSoundOn(!isSoundOn)}
        title={isSoundOn ? "Apagar Ambiente" : "Encender Ambiente"}
      >
        {isSoundOn ? '♫' : '✕'}
      </button>

      <div className="app-wrapper">
        
        <div className="container">
          <h1 className="title">Kitty Tasks</h1>
          
          <div className="cat-display-area">
            <div className="speech-bubble">
               {progressPercentage === 100 && totalTasks > 0 ? '¡Día Completado!' : 
                catMood === 'happy' ? '¡Yummy! Tarea lista' : 'Zzz... esperando...'}
            </div>
            <img 
              src={catMood === 'happy' ? "/happy.gif" : "/sleep.gif"}
              alt="Pixel Cat" 
              className="cat-image"
            />
          </div>

          <div className="progress-section">
            <div className="progress-bar-border">
                <div 
                    className="progress-bar-fill" 
                    style={{ width: progressPercentage + '%' }}
                ></div>
            </div>
            <span className="progress-text">{progressPercentage}% Completado</span>
          </div>

          <div className="input-group">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe una tarea..."
              onKeyDown={(e) => e.key === 'Enter' && addTodo()}
            />
            <button className="add-btn" onClick={addTodo}>Add</button>
          </div>

          <ul className="todo-list">
            {todos.map(todo => (
              <li key={todo.id} className={todo.completed ? 'completed' : ''}>
                <div className="task-content" onClick={() => toggleComplete(todo.id)}>
                  <div className="custom-checkbox">
                    {todo.completed && (
                      <img src="/check.gif" alt="hecho" className="pixel-check-icon"/>
                    )}
                  </div>
                  <span>{todo.text}</span>
                </div>
                <button className="delete-btn" onClick={(e) => {
                  e.stopPropagation(); deleteTodo(todo.id);
                }}>x</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="calendar-sidebar">
          <div className="calendar-spiral"></div>
          <h3 className="calendar-title">Tracker Mensual</h3>
          <div className="calendar-grid">
            {getDaysInMonth().map(day => {
              const date = new Date();
              const checkDate = new Date(date.getFullYear(), date.getMonth(), day).toISOString().split('T')[0];
              const isDone = completedDays.includes(checkDate);
              const isToday = checkDate === todayString;

              return (
                <div 
                  key={day} 
                  className={`calendar-day ${isDone ? 'done' : ''} ${isToday ? 'today' : ''}`}
                >
                  {day}
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </>
  )
}

export default App