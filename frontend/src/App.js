import logo from './logo.svg';
import IssueList from './component/IssueList';
import IssueAdd from './component/IssueAdd';
import IssueFilter from './component/IssueFilter';
import IssueTable from './component/IssueTable';
import './App.css';

function App() {
  return (
    <>
    <IssueList/>
    <IssueAdd/>
    <IssueFilter/>
    <IssueTable/>
    </>
  );
}

export default App;
