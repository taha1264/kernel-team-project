class AudioProcessor extends AudioWorkletProcessor {
  process(inputs) {
    const input = inputs[0];

    if (input.length > 0 && input[0].length > 0) {
      const samples = input[0];
      const pcm16 = new Int16Array(samples.length);

      for (let index = 0; index < samples.length; index++) {
        const sample = Math.max(-1, Math.min(1, samples[index]));

        pcm16[index] = sample < 0 ? sample * 32768 : sample * 32767;
      }

			this.port.postMessage(pcm16.buffer, [pcm16.buffer])
    }

		return true
  }
}

registerProcessor("audio-processor", AudioProcessor)