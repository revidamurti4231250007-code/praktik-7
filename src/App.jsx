import React from 'react';
import BasicFetchingDemo from './components/BasicFetchingDemo';
import AdvancedFetchingDemo from './components/AdvancedFetchingDemo';
import CRUDOperationsDemo from './components/CRUDOperationsDemo';
import './App.css';

function App() {
    return (
        <div className="app">
            <header className="app-header">
                <h1>Praktikum 7: Data Fetching & CRUD Operations</h1>
                <p>React Hooks, Fetch API, Axios, dan CRUD Operations</p>
            </header>

            <main className="main-content">
                <div className="demo-section">
                    <BasicFetchingDemo />
                </div>

                <div className="demo-section">
                    <AdvancedFetchingDemo />
                </div>

                <div className="demo-section">
                    <CRUDOperationsDemo />
                </div>
            </main>

            <footer className="app-footer">
                <p>© 2024 Praktikum React - Data Fetching & CRUD</p>
            </footer>
        </div>
    );
}

export default App;