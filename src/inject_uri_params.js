const uri = new URL(window.location.href);

if (uri.search === '') {
  uri.searchParams.append('env_forceFullAnimation', '1');
  uri.searchParams.append('env_enableWebSpeech', '1');
  uri.searchParams.append('env_enableVoice', '1');
  uri.searchParams.append('env_supportsWebp', '1');
  window.location.href = uri.toString();
}
