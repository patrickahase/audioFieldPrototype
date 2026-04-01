import React, { Component } from 'react';
import '../App.css';

export class DesktopAudioPlayer extends Component {
  constructor(props) {
    super(props)
    this.state = {
      //audio component
      source1: require('../assets/audiostems/hitom.mp3').default,
      source2: require('../assets/audiostems/hitom.mp3').default,
      source3: require('../assets/audiostems/hitom.mp3').default,
      source4: require('../assets/audiostems/hitom.mp3').default,
      source5: require('../assets/audiostems/hitom.mp3').default,
      source6: require('../assets/audiostems/hitom.mp3').default,
      source7: require('../assets/audiostems/hitom.mp3').default,
      source8: require('../assets/audiostems/hitom.mp3').default,
      source9: require('../assets/audiostems/hitom.mp3').default,
      source10: require('../assets/audiostems/hitom.mp3').default,
      currentAudioTime: 0.0,
      audioDuration: 0.0,
      currentVolume: 1.0,
      tempVolume: 1.0,
      muted: false,
      // current audio timeline width - needs to be adjusted on window resize
      timelineWidth: 0,  
      showVolume: false    
    }
  }
  render() {
    return (
      <div className="AudioPlayerContainer">
        <div className="AudioPlayer" id="audioplayer">
          {/*Buttons*/}
          <button id="pButton" className="play" onClick={() => this.playAudio()} />
          <button id="rButton" className="reset" onClick={() => this.resetAudio()} />
          {/*Audio Timeline*/}
          <div id="timeline" className="timelineloaded">
            <div id="playhead" />
          </div>
          <button id="vButton" className="volume extended" onClick={() => this.muteAudio()}  onMouseLeave={() => this.hideVolume()} />
          {/*Volume*/}
          <div id="volumewrapper" onMouseEnter={() => this.revealVolume()} onMouseLeave={() => this.hideVolume()}>
            <div id="volumeslider">
              <div id="volumeindicator" />
            </div>
          </div>

        </div>
      </div>
    )
  }

  componentDidMount() {
    //resize timeline
    window.addEventListener('resize', this.updateTimelineDimensions.bind(this));
    document.getElementById('vButton').addEventListener('mouseenter', e => {this.revealVolume(e)});
    document.getElementById('vButton').addEventListener('mouseleave', e => {this.hideVolume(e)});
    document.getElementById('volumewrapper').addEventListener('mouseenter', e => {this.revealVolume(e)});
    document.getElementById('volumewrapper').addEventListener('mouseleave', e => {this.hideVolume(e)});
    this.audioInit();
  }
  audioInit(){
    this.music1 = document.getElementById('audiotag1');
    this.music1.src = this.state.source1;
    this.music2 = document.getElementById('audiotag2');
    this.music2.src = this.state.source2;
    this.music3 = document.getElementById('audiotag3');
    this.music3.src = this.state.source3;
    this.music4 = document.getElementById('audiotag4');
    this.music4.src = this.state.source4;
    this.music5 = document.getElementById('audiotag5');
    this.music5.src = this.state.source5;
    this.music6 = document.getElementById('audiotag6');
    this.music6.src = this.state.source6;
    this.music7 = document.getElementById('audiotag7');
    this.music7.src = this.state.source7;
    this.music8 = document.getElementById('audiotag8');
    this.music8.src = this.state.source8;
    this.music9 = document.getElementById('audiotag9');
    this.music9.src = this.state.source9;
    this.music10 = document.getElementById('audiotag10');
    this.music10.src = this.state.source10;
    /*
    if (!this.state.playInit){
    //link the audio player references
    this.music = document.getElementById('audiotag');
    this.music.src = this.state.source;
    this.playhead = document.getElementById('playhead');
    this.timeline = document.getElementById('timeline');
    this.timelineWidth = this.timeline.offsetWidth;
    //if audio duration changes update state
    this.music.addEventListener('durationchange', (e) => {
      this.setState({
        audioDuration: this.music.duration,
        timelineWidth: this.timeline.offsetWidth
      }) });
    //if waiting for audio to load
    this.music.addEventListener('waiting', (e) => {
      this.timeline.className = "";
      this.timeline.className = "timelineloading";
    });
    //if audio now playing
    this.music.addEventListener('playing', (e) => {
      this.timeline.className = "";
      this.timeline.className = "timelineloaded";
    });
    //move the playhead as audio plays
    this.music.addEventListener('timeupdate', this.timeUpdate, false);
    //handle audio timeline click only after ending
   
      this.timeline.addEventListener("click", e => {
        this.movePlayhead(e);
        this.music.currentTime = this.state.audioDuration * this.clickPlayPercent(e);
      }, false);
      let pButton = document.getElementById("pButton");
      pButton.style.backgroundPositionY = "-50%";
      this.resetAudio();
 
    //handle volume setting click
    document.getElementById('volumewrapper').addEventListener('click', e => {
      this.moveVolumeIndicator(e);
    }, false);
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
    const gainNode = audioContext.createGain();
    const source = audioContext.createMediaElementSource(this.music);
    source.connect(gainNode);
    gainNode.connect(audioContext.destination);
    this.setState({
      gainData: gainNode,
      audioContext: audioContext,
      audioDuration: this.music.duration,
      timelineWidth: this.timelineWidth,
      playInit: true
    })
    }
    */
  }
  updateTimelineDimensions(){
    if(this.timeline){
      this.setState({ timelineWidth: this.timeline.offsetWidth });
    }

  }
  playAudio() {
    this.music1.play();
    this.music2.play();
    this.music3.play();
    this.music4.play();
    this.music5.play();
    this.music6.play();
    this.music7.play();
    this.music8.play();
    this.music9.play();
    this.music10.play();
    /*
    let pButton = document.getElementById('pButton');
    // trigger stage 2 if first click
    if (!this.state.playInit){
      this.audioInit();
    }
    if (!this.state.resInit){
      this.setState({
        resInit: true
      })
    }
    if (this.music.paused) {
      this.music.play();
      pButton.style.backgroundPositionY = "150%";
    } else {
      this.music.pause();
      pButton.style.backgroundPositionY = "-50%";
    } */
  }
  muteAudio() {
    let vButton = document.getElementById('vButton');
      if(!this.state.muted){
        this.setState({muted: true})
        vButton.style.backgroundPositionY = "150%";
        this.changeVolume(0.0);
      }
      else{      
        this.setState({muted: false})
        vButton.style.backgroundPositionY = "-50%";
        this.changeVolume(this.state.currentVolume);
        }
          
  }
  //reset track to beginning
  resetAudio() { this.music.currentTime = 0; }
  //change volume
  changeVolume(vol){
    this.state.gainData.gain.setValueAtTime(vol, this.state.audioContext.currentTime);
  }
  //volume display
  revealVolume() {
    document.getElementById("volumewrapper").style.height = '400%';
    // trigger stage 2 if first click
    if (!this.state.playInit){
      this.audioInit();
      this.setState({
        playInit: true
      })
    }
  }
  hideVolume() {
    document.getElementById("volumewrapper").style.height = '0%';
  }
  //move volume slider
  moveVolumeIndicator(e) {
    if(this.state.muted){
      this.setState({muted: false})
      document.getElementById("vButton").style.backgroundPositionY = "-50%";
    }
    var volumeIndicator = document.getElementById("volumeindicator");
    var volumeSlider = document.getElementById("volumeslider");
    var newVolPos = (e.clientY - this.getVolPosition(volumeSlider)) / volumeSlider.offsetHeight;
    if (newVolPos > 0.96)
      { volumeIndicator.style.top = "96%"; }
    if (newVolPos < 0.05)
      { volumeIndicator.style.top = "0%"; }
    if (newVolPos < 0.96 && newVolPos > 0.05)
      { volumeIndicator.style.top = newVolPos*100 + "%"; }
    this.setState({
      currentVolume: 1 - newVolPos
    })
    this.state.gainData.gain.setValueAtTime(this.state.currentVolume, this.state.audioContext.currentTime);
  }
  getVolPosition(el) {
    return el.getBoundingClientRect().top;
  }
  //move audio player playhead when clicked
  movePlayhead(e) {
    var newMargLeft = (e.clientX*0.8 - this.getPlayPosition(this.timeline));
    // if click further left than timeline set playhead to timeline left
    if (newMargLeft < 0) { this.playhead.style.width = '0px'; }
    // if click further right than timeline set playhead to timeline right
    if (newMargLeft > this.state.timelineWidth) { this.playhead.style.marginLeft = this.width + 'px'; }
    //else move to clicked position
    if (newMargLeft >= 0 && newMargLeft <= this.playhead) { this.playhead.style.width = newMargLeft + 'px'; }
  }
  getPlayPosition(el) {
    return el.getBoundingClientRect().left;
  }
  clickPlayPercent(e) {
    return (e.clientX - this.getPlayPosition(this.timeline)) / this.state.timelineWidth;
  }
  //move audio player playhead when playing
  timeUpdate = e => {
    this.setState({ currentAudioTime: e.target.currentTime });
    let playPercent = 100 * (this.state.currentAudioTime / this.state.audioDuration);
    this.playhead.style.width = playPercent + '%';
  };
}

export default DesktopAudioPlayer
