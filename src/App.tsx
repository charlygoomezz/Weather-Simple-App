import styles from './App.module.css';
import Alert from './components/Alert/Alert';
import Form from './components/Form/Form';
import useWeather from './hooks/useWeather';

function App() {
  const { fetchWeather, notFound } = useWeather();

  return (
    <>
      <h1 className={styles.title}>Weather Explorer</h1>

      <div className={styles.container}>
        <Form fetchWeather={fetchWeather} />

        {notFound && <Alert>City not found!</Alert>}
      </div>
    </>
  );
}

export default App;
