export const WinNotifPlugin = async ({ client, $ }) => {
  // ==========================================
  // CONFIGURATION
  // ==========================================
  const CONFIG = {
    // Set to 'false' to use the default Windows notification sound.
    // Set to 'true' to use your custom audio file.
    useCustomSound: false, 
    
    // If 'useCustomSound' is true, specify the path to your .wav file here.
    // Make sure to use double backslashes (\\) for Windows paths.
    customSoundPath: "C:\\sound\\finish.wav"
  };
  // ==========================================

  return {
    event: async ({ event }) => {
      // Trigger when the OpenCode session finishes its task
      if (event.type === "session.idle") {
        await client.app.log({
          body: {
            service: "win-notif",
            level: "info",
            message: "Session finished, triggering sound...",
          },
        });

        if (CONFIG.useCustomSound) {
          // Play custom .wav file using Windows PresentationCore
          await $`powershell -c "Add-Type -AssemblyName presentationCore; \\$m = New-Object System.Windows.Media.MediaPlayer; \\$m.Open('${CONFIG.customSoundPath}'); \\$m.Play(); Start-Sleep -s 5"`;
        } else {
          // Play default Windows exclamation sound
          await $`powershell -c "[System.Media.SystemSounds]::Exclamation.Play()"`;
        }
      }
    },
  };
};