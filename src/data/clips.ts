// Sample edits shown on the site.
// Stock footage: Mixkit (mixkit.co) — free for commercial use under the Mixkit License.
// "own-*" clips are Clipfolio's own sample renders.
// These are style samples, not client results: swap in real client clips + real numbers when you have permission.

export type Platform = 'tiktok' | 'reels' | 'shorts';

export interface ClipItem {
  id: string;
  video: string;
  poster: string;
  niche: string;
  /** caption words; wrap a word in *asterisks* to highlight it */
  caption: string;
  format: string;
  platform: Platform;
}

const c = (id: string, file: string, niche: string, caption: string, format: string, platform: Platform): ClipItem => ({
  id,
  video: `/clips/${file}.mp4`,
  poster: `/clips/${file}.jpg`,
  niche,
  caption,
  format,
  platform,
});

export const clipsData: ClipItem[] = [
  c('c1', 'own-1', 'Podcast', 'nobody tells you *this* about VC money', 'Contrarian hook', 'tiktok'),
  c('c2', 'creator-talk', 'Creator', 'i quit my job and *tripled* my income', 'Story hook', 'reels'),
  c('c3', 'gamer', 'Gaming', 'the clutch *nobody* saw coming', 'Cold open', 'shorts'),
  c('c4', 'own-2', 'Podcast', '99% of podcasts *die* by episode 10', 'Stat hook', 'reels'),
  c('c5', 'battle-ropes', 'Fitness', 'stop doing cardio *like this*', 'Myth vs truth', 'tiktok'),
  c('c6', 'radio-host', 'Podcast', 'the question that *ended* the interview', 'Tension cut', 'shorts'),
  c('c7', 'own-3', 'Dance / Music', 'the drop *hits* at 0:07', 'Beat-synced', 'tiktok'),
  c('c8', 'dunk', 'Sports', 'he did this *at 41*', 'Replay loop', 'reels'),
  c('c9', 'vlogger', 'Education', 'you have been doing this *wrong*', 'Pattern break', 'shorts'),
  c('c10', 'boxer', 'Fitness', '3 rounds. *zero* breaks.', 'Kinetic captions', 'tiktok'),
  c('c11', 'own-5', 'Business', 'never negotiate salary *like this*', 'Authority hook', 'reels'),
  c('c12', 'esports', 'Gaming', 'chat went *insane* after this', 'Reaction cut', 'shorts'),
  c('c13', 'creator-color', 'Creator', 'pov: your edit finally *hits*', 'Trend format', 'tiktok'),
  c('c14', 'mic-check', 'Podcast', 'the mic was still *on*', 'Cold open', 'reels'),
];

export const heroClips = ['c1', 'c2', 'c3', 'c5', 'c7'].map((id) => clipsData.find((x) => x.id === id)!);
