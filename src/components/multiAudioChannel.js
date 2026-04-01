import React, { Component } from 'react'

export class MultiAudioChannel extends Component {
  constructor(props) {
    super(props)
    this.state = {
      currentAudioTime: 0.0,
      audioDuration: 0.0,
      audioRef: null,
      currentVolume: 1.0,
    }
  }
  render() {
    return (
      <>
      <audio 
        className="audiochanneltag" 
        id={'audiochannel'+this.props.index}
        type="audio/mpg" 
        preload="auto"
        loop="true"
        src={this.props.audioSource}
        controls />
      
      <div className="channelwrappertag" id={'channelwrapper'+this.props.index}>
        <div className="channelslidertag" id={'channelslidertag'+this.props.index}>
          <div className="channelvolumeindicatortag" id={'channelvolumeindicatortag'+this.props.index}/>
        </div>
      </div>

      </>
    )
  }
  componentDidMount() {
    this.setState({audioRef: document.getElementById('audiochannel'+this.props.index)}, () => {
      // when audio is loaded
      this.state.audioRef.addEventListener('durationchange', this.audioLoad.bind(this), false);
      // add animation
      if(this.state.audioRef.id === 'audiochannel1'){
        this.state.audioRef.addEventListener('timeupdate', this.timeUpdate, false);
      }
    })        
  }

  audioLoad(){
    this.setState({audioDuration: this.state.audioRef.duration});    
    //handle volume setting click
    document.getElementById('channelwrapper'+this.props.index).addEventListener('click', e => {
      this.moveVolumeIndicator(e);
    }, false);
    const gainNode = this.props.audioContext.createGain();
    /// Why is this setting to 0?
    if(this.state.audioRef.id === 'audiochannel0'){
      const source = this.props.audioContext.createMediaElementSource(this.state.audioRef);
      source.connect(gainNode);
      gainNode.connect(this.props.audioContext.destination);
    }
    //const source = this.props.audioContext.createMediaElementSource(this.state.audioRef);
    //source.connect(gainNode);
    //gainNode.connect(this.props.audioContext.destination);
    this.setState({
      gainData: gainNode,
      audioDuration: this.state.audioRef.duration,
    })
    this.state.audioRef.removeEventListener('durationchange', this.audioLoad.bind(this), false);
  }

  //move volume slider
  moveVolumeIndicator(e) {
    var volumeIndicator = document.getElementById('channelvolumeindicatortag'+this.props.index);
    var volumeSlider = document.getElementById('channelslidertag'+this.props.index);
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
    this.state.gainData.gain.setValueAtTime(this.state.currentVolume, this.props.audioContext.currentTime);
  }
  getVolPosition(el) {
    return el.getBoundingClientRect().top;
  }

  //animate colour when playing !!! REQUEST ANIMATION FRAME
  timeUpdate = e => {
    this.setState({ currentAudioTime: e.target.currentTime });
    let playPercent = 256 * (this.state.currentAudioTime / this.state.audioDuration);
    //this.playhead.style.width = playPercent + '%';
    document.getElementById('channelslidertag'+this.props.index).style.backgroundColor = 'rgb('+playPercent+','+playPercent+','+playPercent+')';
    document.getElementById('channelslidertag'+this.props.index).style.transition = '0.3s';
  }
}

export default MultiAudioChannel