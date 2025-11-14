let audioContext;
let oscillator;
let gainNode;

function stop() {
 if (oscillator) {
  oscillator.stop();
  oscillator.disconnect();
 }
}

function play(note) {
 if (!audioContext) audioContext = new AudioContext();
 stop();

 oscillator = audioContext.createOscillator();
 gainNode = audioContext.createGain();
 oscillator.type = "sine";
 oscillator.frequency.value = note;
 gainNode.gain.value = 0.5;
 oscillator.connect(gainNode);
 gainNode.connect(audioContext.destination);
 oscillator.start();
}
