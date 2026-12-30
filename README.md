# Alderwatch

**It started with a game of fetch. Then the raiders took Biscuit.**

Grab your sword and follow the trail from your cabin to the Shattered Coast. Learn new moves, dodge the raiders’ attacks and bring your dog home in this single-player woodland adventure.

[**Watch the trailer · 0:26**](media/alderwatch-trailer.mp4) · [**Download for Windows**](#download-for-windows-x64) · [Controls](#controls)

[![Watch the Alderwatch trailer. A ranger and Biscuit look out over an evergreen valley from their cabin.](media/hero.webp)](media/alderwatch-trailer.mp4)

## Download for Windows x64

Alderwatch is free to play. It runs offline without a separate Godot installation.

[**Download Alderwatch · 186 MiB ZIP**](https://github.com/jacobds/Alderwatch-Showcase/releases/download/windows-preview/Alderwatch-Windows-x64.zip) · [Release notes](https://github.com/jacobds/Alderwatch-Showcase/releases/tag/windows-preview)

<details>
<summary>Verify the download with SHA-256</summary>

The executable is unsigned. Open PowerShell in the download folder, run this command and compare the result with the [published checksum](SHA256SUMS.txt).

```powershell
Get-FileHash .\Alderwatch-Windows-x64.zip -Algorithm SHA256
```

`AA74AEC1FA9A1D6D8F706DB9210CE318A2FA27264169DE9076D3C913F1C37DA8`

If the hashes differ, discard that copy and download the ZIP again before running it.

</details>

## On Biscuit’s trail

| [![The ranger and Biscuit pass a mill in autumn](media/road.webp)](media/road.webp) | [![Blue crystals beside timber mine supports](media/mine.webp)](media/mine.webp) | [![A fishing village and its harbor in the sunshine](media/coast.webp)](media/coast.webp) |
| --- | --- | --- |
| **The King’s Road** | **Old Slate Mine** | **The Shattered Coast** |
| Follow the woodland trails past the mill. Look for landmarks that teach you new moves. | Head into the mountain, where blue crystals light the old timber supports. | Take the winding road down to the sea and explore the fishing village by the harbor. |

## Start playing

1. Right-click `Alderwatch-Windows-x64.zip` and choose **Extract All**.
2. Open the extracted `Alderwatch` folder and run `Alderwatch.exe`. Keep `Alderwatch.pck` beside it.
3. Choose **Play**. In your first fight, watch the attack markers on the ground, dodge clear and strike when you see an opening.

## Controls

| Action | Keyboard and mouse |
| --- | --- |
| Move | `W` `A` `S` `D` |
| Turn the camera | Hold right mouse and move the mouse |
| Zoom | Mouse wheel |
| Sword abilities | `1` Sweep, `2` Thrust, `3` Cleave, `4` Pulse, `5` Rush |
| Dodge / jump | `Shift` / `Space` |
| Interact | `G` |
| Map / pause | `M` / `Esc` |

## Credits

All game programming was done with **[OpenAI Codex](https://openai.com/codex/)**.

- **Art and engine** · Built with [Godot 4.7.2](https://godotengine.org/). [Quaternius](https://quaternius.com/) created character models, animations and village buildings.
- **Music and voices** · The soundtrack includes music by [Emily Hartnett](https://emilyhartnett.itch.io/essential-medievalfantasy-music-pack). Seven regional themes and Biscuit’s voice were generated with OpenAI Sound.
- **Sound effects** · Krag’s effects incorporate [Branch Wood Stress Cracking](https://soundbible.com/518-Branch-Wood-Stress-Cracking.html) by Mike Koenig under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

The extracted `licenses` folder includes engine notices and asset credits. See `licenses/assets/audio/SOURCE.md` for full music and sound credits.
