const app = getApp();

let audioContext = null;

const initAudio = () => {
  if (!audioContext) {
    audioContext = wx.createInnerAudioContext();
    audioContext.volume = 0.5;
  }
  return audioContext;
};

const playSuccessSound = () => {
  const audio = initAudio();
  audio.src = '/assets/sounds/success.mp3';
  audio.play();
};

const playClickSound = () => {
  const audio = initAudio();
  audio.src = '/assets/sounds/click.mp3';
  audio.play();
};

const playBackgroundMusic = (url) => {
  const bgAudioManager = wx.getBackgroundAudioManager();
  bgAudioManager.title = '舒心背景音乐';
  bgAudioManager.epname = '心事树洞';
  bgAudioManager.singer = '未知艺术家';
  bgAudioManager.coverImgUrl = '';
  bgAudioManager.src = url;
  bgAudioManager.play();
};

const stopBackgroundMusic = () => {
  const bgAudioManager = wx.getBackgroundAudioManager();
  bgAudioManager.stop();
};

const pauseBackgroundMusic = () => {
  const bgAudioManager = wx.getBackgroundAudioManager();
  bgAudioManager.pause();
};

const resumeBackgroundMusic = () => {
  const bgAudioManager = wx.getBackgroundAudioManager();
  bgAudioManager.play();
};

const setVolume = (volume) => {
  if (audioContext) {
    audioContext.volume = Math.max(0, Math.min(1, volume));
  }
};

module.exports = {
  initAudio,
  playSuccessSound,
  playClickSound,
  playBackgroundMusic,
  stopBackgroundMusic,
  pauseBackgroundMusic,
  resumeBackgroundMusic,
  setVolume
};