// Voqalize validates the listening and speaking languages together at offer time.
export function voiceSessionConfig(voice, language = 'en') {
 return {record:false,stt:{language},tts:{voice,language}};
}
