import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import TaskManager from './components/TaskManager'
import n from './components/n'
import './App.css'


function App() {
    return (
        <div>
            <h1>Task Manager</h1>
            <TaskManager />
            <n />
        </div>
    );
}

export default App
