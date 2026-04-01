import React, { Component } from 'react'
import MultiAudioChannel from './multiAudioChannel'

export class MultiAudioWrapper extends Component {
  constructor(props) {
    super(props)
    this.state = {
      audioFiles: [
        require('../assets/audiostems/hitom.mp3'),
        require('../assets/audiostems/midtom.mp3'),
        require('../assets/audiostems/lotom.mp3'),
        require('../assets/audiostems/chh.mp3')],
      isPlaying: false,
      audioContext: null,
    }
  }
  render() {
    return (
      <>
      {Array.from(Array(this.state.audioFiles.length)).map((x, index) => 
        <MultiAudioChannel index={index} audioSource={this.state.audioFiles[index]} audioContext={this.state.audioContext} />)}
      <button onClick={() => this.playAudio()}>play</button>
      </>
    )
  }
  componentDidMount() {
    //this.getAudioFiles();
    this.createAudioTagList();
    this.createAudioContext();
  }
  getAudioFiles() {
    /* fetch(`/api/filenames`, {
      headers: {
        'Content-type': 'application/json'
      },
      method: 'GET'
    })
    .then(response => response.json())
    .then(res => this.setState({audioFiles: res}))
    .then(this.fileChecker.bind(this));   */  
  }

  fileChecker(){
    //console.log(this.state.audioFiles)
  }

  createAudioTagList(){
    let audioTagCollection = document.getElementsByClassName('audiochanneltag');
    this.setState({audioTagCollection: audioTagCollection});
  }
  createAudioContext(){
    //set up gain
    var AudioContext = window.AudioContext // Default
      || window.webkitAudioContext // Safari and old versions of Chrome
      || false;
    if (AudioContext) {
        // Do whatever you want using the Web Audio API
        var audioContext = new AudioContext;
        // ...
    } else {
        // Web Audio API is not supported
        // Alert the user
        alert("Sorry, but the Web Audio API is not supported by your browser. Please, consider upgrading to the latest version or downloading Google Chrome or Mozilla Firefox");
    }
    this.setState({
      audioContext: audioContext,
    })
  }

  playAudio(){
    if(!this.state.isPlaying){
      for (let i =0; i < this.state.audioFiles.length; i++){
        this.state.audioTagCollection[i].play();
      }
      this.setState({isPlaying: true})
    } else {
      for (let i =0; i < this.state.audioFiles.length; i++){
        this.state.audioTagCollection[i].pause();
      }
      this.setState({isPlaying: false})
    }
    
  }
}

export default MultiAudioWrapper
