import React, { Component } from 'react'

export class SpatialAudioField extends Component {
  constructor(props) {
    super(props)
    this.state = {
      audioFiles: [],
      isPlaying: false,
      audioContext: null,
    }
    this.getMousePosition = this.getMousePosition.bind(this);
  }
  render() {
    return (
      <div id="spatial-audio-wrapper">
        <audio src={require('../assets/audiostems/hitom.mp3')} id='asrc1' loop="true"></audio>
        <audio src={require('../assets/audiostems/lotom.mp3')} id='asrc2' loop="true"></audio>
        <audio src={require('../assets/audiostems/midtom.mp3')} id='asrc3' loop="true"></audio>
        <audio src={require('../assets/audiostems/chh.mp3')} id='asrc4' loop="true"></audio>
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" id='environment-wrapper'>
          {/*TL*/}
          <circle fill="blue"cx="1" cy="1" r="1"/>
          {/*TR*/}
          <circle fill="blue"cx="99" cy="1" r="1"/>
          {/*BL*/}
          <circle fill="blue"cx="1" cy="99" r="1"/>
          {/*BR*/}
          <circle fill="blue"cx="99" cy="99" r="1"/>
          {/*Listener*/}
          <circle id='listener-circle' fill="red" cx="0" cy="0" r="1" transform={"translate(50 50)"}/>
        </svg>
        <button data-playing="false" role="switch">Play/Pause</button>
  

      </div>
    )
  }
  componentDidMount() {
    document.getElementById('spatial-audio-wrapper').addEventListener('mousemove', e => this.moveListener(e));
    this.setupContext();
    

  }
  moveListener(e){
    var coord = this.getMousePosition(e);
    document.getElementById('listener-circle').transform.baseVal.getItem(0).setTranslate(coord.x, coord.y);
    this.state.listener.positionX = coord.x;
    this.state.listener.positionY = coord.y;
    this.state.listener.setPosition(coord.x,coord.y,0);
    //console.log(this.state.listener.positionX)
  }
  getMousePosition(e) {
    var CTM = document.getElementById('environment-wrapper').getScreenCTM();
    return {
      x: (e.clientX - CTM.e) / CTM.a,
      y: (e.clientY - CTM.f) / CTM.d
    };
  }
  setupContext(){
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioContext();
    const listener = audioCtx.listener;
    listener.positionX = 0;
    listener.positionY = 0;
    listener.positionZ = 0;

    listener.forwardX = 0;
    listener.forwardY = 0;
    listener.forwardZ = -1;

    listener.upX = 0;
    listener.upY = 0;
    listener.upZ = 0;

    const pannerModel = 'HRTF';
    const innerCone = 360;
    const outerCone = 360;
    const outerGain = 0.3;
    const distanceModel = 'linear';
    const maxDistance = 10000;
    const refDistance = 1;
    const rollOff = 80;

    const positionX = -50;
    const positionY = 50;
    const positionZ = -10;
    
    const orientationX = 0.0;
    const orientationY = 0.0;
    const orientationZ = -1.0;

    const pannerTL = new PannerNode(audioCtx, {
    panningModel: pannerModel,
    distanceModel: distanceModel,
    positionX: -50,
    positionY: 50,
    positionZ: -10,
    orientationX: orientationX,
    orientationY: orientationY,
    orientationZ: orientationZ,
    refDistance: refDistance,
    maxDistance: maxDistance,
    rolloffFactor: rollOff,
    coneInnerAngle: innerCone,
    coneOuterAngle: outerCone,
    coneOuterGain: outerGain
    })
    const pannerTR = new PannerNode(audioCtx, {
    panningModel: pannerModel,
    distanceModel: distanceModel,
    positionX: 50,
    positionY: 50,
    positionZ: -10,
    orientationX: orientationX,
    orientationY: orientationY,
    orientationZ: orientationZ,
    refDistance: refDistance,
    maxDistance: maxDistance,
    rolloffFactor: rollOff,
    coneInnerAngle: innerCone,
    coneOuterAngle: outerCone,
    coneOuterGain: outerGain
    })
    const pannerBL = new PannerNode(audioCtx, {
    panningModel: pannerModel,
    distanceModel: distanceModel,
    positionX: -50,
    positionY: -50,
    positionZ: -10,
    orientationX: orientationX,
    orientationY: orientationY,
    orientationZ: orientationZ,
    refDistance: refDistance,
    maxDistance: maxDistance,
    rolloffFactor: rollOff,
    coneInnerAngle: innerCone,
    coneOuterAngle: outerCone,
    coneOuterGain: outerGain
    })
    const pannerBR = new PannerNode(audioCtx, {
    panningModel: pannerModel,
    distanceModel: distanceModel,
    positionX: 50,
    positionY: -50,
    positionZ: -10,
    orientationX: orientationX,
    orientationY: orientationY,
    orientationZ: orientationZ,
    refDistance: refDistance,
    maxDistance: maxDistance,
    rolloffFactor: rollOff,
    coneInnerAngle: innerCone,
    coneOuterAngle: outerCone,
    coneOuterGain: outerGain
    })
    // get the audio element
const audioElement1 = document.querySelector('audio');

// pass it into the audio context
const track1 = audioCtx.createMediaElementSource(document.getElementById('asrc1'));
track1.connect(pannerTL).connect(audioCtx.destination);
const track2 = audioCtx.createMediaElementSource(document.getElementById('asrc2'));
track2.connect(pannerTR).connect(audioCtx.destination);
const track3 = audioCtx.createMediaElementSource(document.getElementById('asrc3'));
track3.connect(pannerBL).connect(audioCtx.destination);
const track4 = audioCtx.createMediaElementSource(document.getElementById('asrc4'));
track4.connect(pannerBR).connect(audioCtx.destination);

    // select our play button
    const playButton = document.querySelector('button');

    playButton.addEventListener('click', function() {

      document.getElementById('asrc1').play();
      document.getElementById('asrc2').play();
      document.getElementById('asrc3').play();
      document.getElementById('asrc4').play();

    }, false);

    this.setState({audioCtx: audioCtx, listener: listener});


  }
}

export default SpatialAudioField
