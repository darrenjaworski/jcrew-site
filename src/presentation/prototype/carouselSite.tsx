import { useState } from "react";
import "./carouselSite.css";
import headshot from "../imgs/bio-image-2.jpg";
import profile from "../imgs/bio-image.jpg";
import carousel from "../imgs/media/carousel.jpg";
import masterclass from "../imgs/hero/masterclass.jpg";
import backstage from "../imgs/media/backstage.jpg";
import yes from "../imgs/media/yes-musical.jpg";
import oklahoma from "../imgs/hero/oklahoma-interactive.jpg";
import phil from "../imgs/media/phil.jpg";

const RESUME =
  "https://docs.google.com/document/d/1oQkMS850YCeL3G1cNVuByMch7PQu5ajZ1Ks-hf4EU_w/edit?usp=drive_link";
const HEADSHOT =
  "https://drive.google.com/file/d/1UVRAucV2XZGoibcKIZOf0q8k1Pu37PtK/view?usp=drive_link";
const LESSONS = "mailto:julianne.e.reynolds@gmail.com?subject=Voice%20lessons";

const shows = [
  { name: "Carousel", img: carousel, focus: "50% 20%", line: "Julie Jordan at Lyric Theatre of Oklahoma, 2022", credit: "Miki Galloway" },
  { name: "Master Class", img: masterclass, focus: "50% 25%", line: "Sharon Graham at Lyric Theatre of Oklahoma, 2021, with Natalie Cordone", credit: "Miki Galloway" },
  { name: "The Sound of Music", img: backstage, focus: "50% 30%", line: "Backstage at Lyric Theatre of Oklahoma, 2023", credit: "Bailey Maxwell" },
  { name: "Oklahoma!", img: oklahoma, focus: "55% 50%", line: "Female swing on Lyric Theatre’s Oklahoma! Interactive tour, 2022–23", credit: "Miki Galloway" },
  { name: "Yes! The Musical", img: yes, focus: "40% 50%", line: "Ashley, the bride, in concert in Oklahoma City, 2022", credit: "Yes! The Musical" },
  { name: "Red, White & Boom", img: phil, focus: "50% 50%", line: "OKC Philharmonic Independence Day concert at Scissortail Park, 2023", credit: "Alonzo J. Adams for The Oklahoman" },
];

const videos = [
  { id: "3Y97SEG7_xg", song: "What Baking Can Do", from: "Waitress", with: "Accompanied by Matthew Stephenson" },
  { id: "9bVsvoPwEVU", song: "Someone Woke Up", from: "Do I Hear a Waltz?", with: "Accompanied by Reagan Castille at The Chain Theatre, NYC" },
];

const Video = ({ id, song, from, with: by }: (typeof videos)[number]) => {
  const [on, setOn] = useState(false);
  return (
    <figure className="video">
      <div className="frame">
        {on ? (
          <iframe src={`https://www.youtube.com/embed/${id}?autoplay=1`} title={song} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <button onClick={() => setOn(true)} aria-label={`Play ${song}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" />
            <span aria-hidden="true">▶</span>
          </button>
        )}
      </div>
      <figcaption>
        <strong>{song}</strong>
        <em>{from}</em>
        {by}
      </figcaption>
    </figure>
  );
};

export const CarouselSite = () => {
  const [i, setI] = useState(0);
  const show = shows[i];
  return (
    <div className="cs">
      <div className="awning" aria-hidden="true" />
      <nav>
        <a href="#shows">Shows</a>
        <a href="#watch">Watch</a>
        <a className="mark" href="#top"><img src="jr-icon.jpg" alt="Julianne Reynolds, home" /></a>
        <a href="#lessons">Lessons</a>
        <a href="#contact">Contact</a>
      </nav>

      <header id="top">
        <h1>Julianne Reynolds</h1>
        <p>Performer & Teacher</p>
        <div className="arches">
          <img src={headshot} alt="Julianne laughing, in a denim jacket" />
          <img src={carousel} alt="Julianne as Julie Jordan in Carousel" />
          <img src={profile} alt="Julianne smiling in profile" />
        </div>
        <div className="actions">
          <a className="btn" href="#watch">Watch me sing</a>
          <a className="btn ghost" href="#lessons">Take a voice lesson</a>
        </div>
      </header>

      <section id="shows">
        <h2>Pick a show</h2>
        <div className="picker" role="group" aria-label="Shows">
          {shows.map((s, n) => (
            <button key={s.name} aria-pressed={n === i} onClick={() => setI(n)}>
              <img src={s.img} alt="" style={{ objectPosition: s.focus }} />
              {s.name}
            </button>
          ))}
        </div>
        <figure className="stage" aria-live="polite">
          <img key={show.name} src={show.img} alt={show.name} style={{ objectPosition: show.focus }} />
          <figcaption>
            <h3>{show.name}</h3>
            <p>{show.line}</p>
            <small>Photo: {show.credit}</small>
            <a href={RESUME} target="_blank" rel="noreferrer">See my full résumé</a>
          </figcaption>
        </figure>
      </section>

      <section className="reviews">
        <blockquote>
          <p>“Julianne Reynolds is angelic and loving as Julie Jordan.”</p>
          <a href="https://www.broadwayworld.com/oklahoma/article/Review-Lyric-Theatres-CAROUSEL-Dazzles-on-the-Civic-Center-stage-20220707" target="_blank" rel="noreferrer">Adrienne Proctor, BroadwayWorld</a>
        </blockquote>
        <blockquote>
          <p>“…she lifts the wistful ‘What’s the Use of Wond’rin’ to great heights.”</p>
          <a href="https://www.oklahoman.com/story/entertainment/2022/07/08/dazzling-classic-carousel-worth-a-whirl-for-okc-musical-theater-fans/65368129007/" target="_blank" rel="noreferrer">Brandy McDonnell, The Oklahoman</a>
        </blockquote>
      </section>

      <section id="watch">
        <h2>Watch me sing</h2>
        <div className="videos">{videos.map((v) => <Video key={v.id} {...v} />)}</div>
      </section>

      <section className="about">
        <div>
          <h2>Hi, I’m Julianne</h2>
          <p>I’m a New Mexico-raised, Oklahoma City University-trained actor, musician, and voice teacher. I am a devotee of the unique power of performance and collective creative expression, whether on stage, on screen, in rehearsal, or in a classroom. Nothing makes me happier than collaborating with others on a shared artistic vision.</p>
          <p>If I’m not performing or teaching, you might find me gaming, snapping Fujifilm photos with my husband Darren, or cuddling with my cat Bingley.</p>
          <p>I have residences in New York City and Oklahoma City.</p>
        </div>
        <img src={profile} alt="" />
      </section>

      <section id="lessons" className="lessons">
        <h2>Voice lessons</h2>
        <p>Private lessons for students of all ages, across multiple styles of singing.</p>
        <ul>
          <li>In person or virtual</li>
          <li>All ages</li>
          <li>Many styles</li>
        </ul>
        <a className="btn" href={LESSONS}>Email me about lessons</a>
      </section>

      <section id="contact" className="contact">
        <h2>Get in touch</h2>
        <dl>
          <div>
            <dt>Representation</dt>
            <dd>Christopher Silveri, Center Stage Management NYC<a href="mailto:christopher@csmanagementnyc.com">christopher@csmanagementnyc.com</a></dd>
          </div>
          <div>
            <dt>Lessons and hellos</dt>
            <dd>Write to me directly<a href={LESSONS}>julianne.e.reynolds@gmail.com</a></dd>
          </div>
          <div>
            <dt>Casting materials</dt>
            <dd>One download<a href={HEADSHOT} target="_blank" rel="noreferrer">Headshot and résumé</a></dd>
          </div>
        </dl>
      </section>

      <footer>
        <p>Headshots by Leslie Hassler Studio, makeup by Juliet Jane, retouching by Fyzal J.</p>
      </footer>
      <div className="awning flip" aria-hidden="true" />
    </div>
  );
};
