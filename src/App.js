import './App.css';
import DesktopAudioPlayer from "./components/desktopAudioPlayer";
import MultiAudioWrapper from './components/multiAudioWrapper';
import SpatialAudioField from './components/spatialAudioField';

function App() {
  return (
    <div className="wrapper">          
      <SpatialAudioField />
       {/*<MultiAudioWrapper />*/}
    </div>
    
  );
}

export default App;
