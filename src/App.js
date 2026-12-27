
import { Switch,Router,Route,NavLink,Redirect } from 'react-router-dom';
import './grid.css'
import './App.css'

import history from './history'
import Grid from './pages/grid';
import Puro from './pages/puro';
import Flex from './pages/flex';


function App() {
  return (
    <Router history={history} >

        <nav className="comparison" aria-label="Comparar técnicas de layout">
          <span>Compare o layout</span>
          <NavLink to="/purohome">CSS puro</NavLink>
          <NavLink to="/gridhome">Grid</NavLink>
          <NavLink to="/flexhome">Flexbox</NavLink>
        </nav>
        <Switch>
        <Redirect exact from="/" to="/purohome" />
        <Redirect exact from="/home" to="/purohome" />
        <Route exact path="/purohome"  render={() => <Puro></Puro>}></Route>
        <Route exact path="/gridhome"  render={() => <Grid></Grid>}></Route>
        <Route exact path="/flexhome"  render={() => <Flex></Flex>}></Route>
     
        </Switch>

    </Router>
  );
}

export default App;
