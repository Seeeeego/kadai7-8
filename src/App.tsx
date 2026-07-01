import './App.css'
import { books } from './datas/books';
import ListTemplate from './components/ui/ListTemplate';

function App() {
  return (
    <>
      <div>
        <ListTemplate src={books}>
          {(item) => (
            <>
              <dt>{item.title}</dt>
              <dd>{item.price}円</dd>
            </>
          )}
        </ListTemplate>
      </div>
    </>
  )
}
export default App