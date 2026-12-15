import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import Root from './Root';

function App() {


  return (
    <SafeAreaProvider>
      <Root/>
    </SafeAreaProvider>
  );
}

export default App;
