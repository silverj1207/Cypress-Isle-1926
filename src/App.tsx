/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from './components/Hero';
import World from './components/World';
import Characters from './components/Characters';
import System from './components/System';
import Prologue from './components/Prologue';
import AudioPlayer from './components/AudioPlayer';

export default function App() {
  return (
    <main className="relative bg-swamp-900 text-parchment font-serif overflow-x-hidden">
      <div className="atmosphere"></div>
      <div className="noise-overlay"></div>
      
      <AudioPlayer />
      <Hero />
      <World />
      <Characters />
      <System />
      <Prologue />
    </main>
  );
}
