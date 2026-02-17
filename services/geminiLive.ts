
import { GoogleGenAI, LiveServerMessage, Modality, Blob } from '@google/genai';

export interface LiveSessionHandlers {
  onAudioData: (buffer: AudioBuffer) => void;
  onTranscription: (text: string, isUser: boolean) => void;
  onInterrupted: () => void;
  onError: (error: any) => void;
}

export function createBase64Decoder() {
  return (base64: string) => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  };
}

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function createBlob(data: Float32Array): Blob {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    int16[i] = data[i] * 32768;
  }
  return {
    data: encode(new Uint8Array(int16.buffer)),
    mimeType: 'audio/pcm;rate=16000',
  };
}

export const connectToUstadzah = async (handlers: LiveSessionHandlers) => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API Key is missing");

  const ai = new GoogleGenAI({ apiKey });
  const inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
  const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (err) {
    handlers.onError(err);
    return;
  }

  const decode = createBase64Decoder();

  const sessionPromise = ai.live.connect({
    model: 'gemini-2.5-flash-native-audio-preview-12-2025',
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
      },
      systemInstruction: 'Anda adalah seorang Ustadzah yang lembut, ramah, dan memotivasi untuk remaja perempuan. Gunakan bahasa Indonesia yang santun namun akrab (girly & aesthetic vibes). Tugas Anda adalah memberikan tips ibadah, motivasi Ramadhan, dan pengingat harian untuk tetap produktif dan spiritual. Gunakan emoji sesekali 🌸🩷✨.',
      inputAudioTranscription: {},
      outputAudioTranscription: {},
    },
    callbacks: {
      onopen: () => {
        const source = inputAudioContext.createMediaStreamSource(stream);
        const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
        scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
          const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
          const pcmBlob = createBlob(inputData);
          sessionPromise.then((session) => {
            session.sendRealtimeInput({ media: pcmBlob });
          });
        };
        source.connect(scriptProcessor);
        scriptProcessor.connect(inputAudioContext.destination);
      },
      onmessage: async (message: LiveServerMessage) => {
        if (message.serverContent?.outputTranscription) {
          handlers.onTranscription(message.serverContent.outputTranscription.text, false);
        } else if (message.serverContent?.inputTranscription) {
          handlers.onTranscription(message.serverContent.inputTranscription.text, true);
        }

        const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
        if (base64Audio) {
          const uint8 = decode(base64Audio);
          const audioBuffer = await decodeAudioData(uint8, outputAudioContext, 24000, 1);
          handlers.onAudioData(audioBuffer);
        }

        if (message.serverContent?.interrupted) {
          handlers.onInterrupted();
        }
      },
      onerror: (e) => handlers.onError(e),
      onclose: () => console.log('Ustadzah session closed'),
    },
  });

  return {
    stop: async () => {
      const session = await sessionPromise;
      session.close();
      stream.getTracks().forEach(track => track.stop());
      await inputAudioContext.close();
      await outputAudioContext.close();
    }
  };
};
