
# Horizine Gaming React App - Fundamentals Showcase

This project demonstrates **core React fundamentals** using the Horizine Gaming tournament system.

## 🚀 Features Demonstrated

### 1. Basic React & Virtual DOM
- React handles efficient UI updates with the Virtual DOM.
- Example: Updating the players list only re-renders that part of the UI.

### 2. State
- Implemented using React Hooks (`useState`).
- Example in `App.jsx`:
  ```jsx
  const [players, setPlayers] = useState([]);
  ```

### 3. Props
- Data and functions passed between components.
- Example:
  ```jsx
  <PlayerForm onAddPlayer={addPlayer} />
  <PlayerTable players={players} onRemove={removePlayer} />
  ```

### 4. JSX
- Components use JSX for templating (HTML-like syntax inside JavaScript).

### 5. Components (Functional & Class)
- **Functional Components**: `PlayerForm`, `PlayerTable`, `Notification`, etc.
- **Class Component**: `Header.jsx`
  ```jsx
  class Header extends Component {
    componentDidMount() {
      console.log("Header Mounted!");
    }
    render() {
      return <h1 className="text-3xl font-bold">Horizine Gaming (Class)</h1>;
    }
  }
  ```

### 6. Lifecycle Methods
- Shown in the `Header` class component with `componentDidMount` and `componentWillUnmount`.

### 7. Fragments
- Used in `App.jsx` to avoid unnecessary wrapper `<div>`s:
  ```jsx
  <>
    <Header />
    <PlayerForm onAddPlayer={addPlayer} />
    <PlayerTable players={players} onRemove={removePlayer} />
  </>
  ```

### 8. Event Handlers
- Implemented with arrow functions in functional components.
- Example in `ActionButtons`:
  ```jsx
  <button onClick={sortByDuration}>Sort by Duration</button>
  ```

---

## 🛠️ Running the Project

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📚 Summary
This project combines **both functional and class components** to show React’s evolution:  
- Hooks (`useState`, `useEffect`) for modern functional components.  
- Lifecycle methods (`componentDidMount`, etc.) for class components.  
- JSX, Props, State, Fragments, and Event Handlers tied together in one app.

