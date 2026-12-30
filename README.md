# Two Colony Stories

[Watch the films](https://gokayfem.github.io/two-colony-stories/)

Two animated fables from **Forms of Search**. Each film follows one worker through a decision that changes the colony. Both feature English synthetic narration, an original score, sound design and optional English captions.

| Film | Algorithm | Duration | Watch |
| --- | --- | --- | --- |
| The Last Light | Artificial Bee Colony | 03:00 | [1080p MP4](https://v3b.fal.media/files/b/0ab74907/9MZOBt_KQIoK9rjSJKaOl_The-Last-Light.mp4) · [WebGL](https://gokayfem.github.io/two-colony-stories/live/ember.html) |
| A Road Made of Memory | Ant Colony Optimization | 03:00 | [1080p MP4](https://v3b.fal.media/files/b/0ab74907/GR1-ocV71TgXhlc03Si9T_A-Road-Made-of-Memory.mp4) · [WebGL](https://gokayfem.github.io/two-colony-stories/live/flint.html) |

## The Last Light

The comb is nearly empty. With daylight slipping away, Ember leaves her familiar patch. Twelve glowing points on a contour map track a run of the [Artificial Bee Colony algorithm](https://www.scholarpedia.org/article/Artificial_bee_colony_algorithm). Watch what happens when a search stops improving.

## A Road Made of Memory

A storm closes the road Flint knows by scent. The light along the forest floor follows pheromone values from a run of [Ant Colony Optimization](https://www.scholarpedia.org/article/Ant_colony_optimization). Thirty-six ants have 243 paths to choose from before the branch falls.

## Playback

**Play film** streams the pre-rendered film at 1920 × 1080 and 48 frames per second. Use the native player controls for captions and full screen. **Live WebGL** runs a standalone edition on your device, independent of external video hosting. Space toggles playback, C toggles subtitles, and F enters full screen. Use the left and right arrows to seek or hold Shift to step frame by frame.

This repository holds the screening site and the two self-contained players. For local viewing run `python3 -m http.server 8000` in the repository and open [localhost](http://localhost:8000). The preview clips are silent. The page respects reduced motion preferences.

Built with Three.js and custom GLSL. See the [original anthology](https://github.com/gokayfem/forms-of-search), [Shader Skills](https://github.com/gokayfem/shader-skills) and [GLSL Studies](https://github.com/gokayfem/glsl-studies). Third-party code notices accompany the players in `live/`.

## Citation

If you use this repository in your work, please cite it using the BibTeX below or the [citation metadata](CITATION.cff). Please also cite any third-party work you use.

Repository maintained by [Gökay Aydoğan](https://www.researchgate.net/profile/Goekay-Aydogan-2) at [fal.ai](https://fal.ai) ([ORCID](https://orcid.org/0000-0002-2343-9433) · [gokay@fal.ai](mailto:gokay@fal.ai)).

<details>
<summary>📚 <i>BibTeX</i></summary>

```bibtex
@misc{aydogan2026twocolonystories,
  author       = {Gökay Aydoğan},
  title        = {{Two Colony Stories}},
  year         = {2026},
  howpublished = {\url{https://github.com/gokayfem/two-colony-stories}},
  note         = {GitHub repository, fal.ai},
  url          = {https://github.com/gokayfem/two-colony-stories}
}
```

</details>
